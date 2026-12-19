---
title: "Veille des prix concurrents avec Python : script et limites"
description: "Suivre les prix de vos concurrents avec Python : données structurées, historique SQLite, alerte si le prix disparaît, limites légales et coût de maintenance."
date: 2026-12-19
updated: 2026-12-19
tags: ["web-scraping", "python", "veille-prix", "sqlite", "automatisation"]
language: fr
translationKey: price-monitoring-python
image: ../../../assets/images/blog/price-monitoring-python/cover.png
imageAlt: "Schéma : une page produit, ses données structurées JSON-LD Offer, un historique SQLite et une alerte"
draft: true
---

**Automatiser la veille des prix, c'est relever à heure fixe le prix de quelques produits sur les sites concurrents, conserver chaque relevé et vous prévenir quand quelque chose change.** Pour quelques dizaines de pages publiques, un script Python et une base SQLite suffisent. La difficulté n'est pas d'écrire le script, mais de savoir quand il se trompe.

<!-- REMPLACER : remplacer ce schéma par une capture de votre historique de prix (sur un site de démonstration ou des pages autorisées). -->
<figure class="figure-wide">

![Schéma du script de veille des prix : la page produit fournit des données structurées Offer, le script les enregistre dans un historique SQLite et déclenche une alerte si le prix change ou disparaît.](../../../assets/images/blog/price-monitoring-python/diagram.png)

<figcaption>Du prix affiché à l'alerte : chaque relevé est conservé, l'absence de prix déclenche une alerte.</figcaption>

</figure>

## Faut-il un script, un outil en ligne ou un prestataire ?

| Votre situation | Choix raisonnable |
|---|---|
| Moins de 10 produits, une fois par semaine | Un tableur rempli à la main |
| Des dizaines de produits, sites simples | Script sur mesure (cet article) |
| Des milliers de références, places de marché | Service spécialisé de suivi des prix |
| Prix affichés seulement après connexion | Demander un flux ou un accord au fournisseur |

Si la veille ne change aucune décision, ne l'automatisez pas. Écrivez d'abord ce que vous ferez quand un concurrent baisse un prix.

## Que faut-il relever exactement ?

Le prix seul trompe. Notez aussi la **devise**, la **disponibilité** (un prix bas sur un produit en rupture ne compte pas), la **date**, et l'**adresse de la page**. Vérifiez à la main que vous comparez le même produit : modèle, capacité, garantie, frais de livraison.

## Une méthode plus solide que les sélecteurs CSS

Beaucoup de tutoriels visent le prix par sa position dans la page (`.price`, `span.amount`). Le moindre changement de design casse le script, parfois sans erreur visible.

De nombreuses boutiques publient aussi des données structurées [schema.org `Offer`](https://schema.org/Offer), destinées aux moteurs de recherche, avec les champs `price`, `priceCurrency` et `availability`. Quand elles existent, elles sont plus stables. Quand elles manquent, il faut revenir aux sélecteurs, site par site.

## Le script complet

Il n'utilise que la bibliothèque standard de Python.

```python
import json
import sqlite3
import time
import urllib.error
import urllib.request
from html.parser import HTMLParser
from urllib.parse import urljoin
from urllib.robotparser import RobotFileParser

AGENT = "veille-prix/1.0"
PRODUITS = [
    # "https://boutique-exemple.com/produit/ordinateur-x",
]


class JsonLd(HTMLParser):
    """Récupère le contenu des balises <script type="application/ld+json">."""

    def __init__(self):
        super().__init__()
        self.blocs, self._lire = [], False

    def handle_starttag(self, tag, attrs):
        if tag == "script" and dict(attrs).get("type") == "application/ld+json":
            self._lire = True
            self.blocs.append("")

    def handle_endtag(self, tag):
        if tag == "script":
            self._lire = False

    def handle_data(self, data):
        if self._lire:
            self.blocs[-1] += data


def chercher_offre(noeud):
    """Parcourt le JSON et renvoie le premier objet qui a un prix."""
    if isinstance(noeud, dict):
        if "price" in noeud:
            return noeud
        noeud = list(noeud.values())
    if isinstance(noeud, list):
        for element in noeud:
            trouve = chercher_offre(element)
            if trouve:
                return trouve
    return None


def extraire_offre(html):
    parser = JsonLd()
    parser.feed(html)
    for bloc in parser.blocs:
        try:
            offre = chercher_offre(json.loads(bloc))
        except json.JSONDecodeError:
            continue
        if offre:
            return (
                float(offre["price"]),
                offre.get("priceCurrency", ""),
                str(offre.get("availability", "")).rsplit("/", 1)[-1],
            )
    return None


def telecharger(url):
    req = urllib.request.Request(url, headers={"User-Agent": AGENT})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read().decode(r.headers.get_content_charset() or "utf-8", "replace")


def autorise(url):
    robots = RobotFileParser()
    try:
        robots.parse(telecharger(urljoin(url, "/robots.txt")).splitlines())
    except urllib.error.HTTPError as e:
        return e.code == 404  # pas de fichier : autorisé ; autre erreur : on s'abstient
    except urllib.error.URLError:
        return False
    return robots.can_fetch(AGENT, url)


def enregistrer(db, url, prix, devise, stock):
    """Ajoute le relevé et renvoie le prix précédent (ou None)."""
    ligne = db.execute(
        "SELECT prix FROM releves WHERE url = ? ORDER BY id DESC LIMIT 1", (url,)
    ).fetchone()
    db.execute(
        "INSERT INTO releves (url, prix, devise, stock) VALUES (?, ?, ?, ?)",
        (url, prix, devise, stock),
    )
    db.commit()
    return ligne[0] if ligne else None


def ouvrir_base(chemin="prix.db"):
    db = sqlite3.connect(chemin)
    db.execute(
        """CREATE TABLE IF NOT EXISTS releves (
            id INTEGER PRIMARY KEY, url TEXT, prix REAL, devise TEXT,
            stock TEXT, releve_le TEXT DEFAULT CURRENT_TIMESTAMP)"""
    )
    return db


def main():
    db = ouvrir_base()
    for url in PRODUITS:
        if not autorise(url):
            print("Refusé par robots.txt ou robots.txt illisible :", url)
            continue
        try:
            offre = extraire_offre(telecharger(url))
        except (urllib.error.URLError, ValueError) as e:
            print("Échec :", url, e)
            continue
        if offre is None:
            print("ALERTE : aucun prix trouvé, la page a peut-être changé :", url)
            continue
        prix, devise, stock = offre
        ancien = enregistrer(db, url, prix, devise, stock)
        if ancien is not None and ancien != prix:
            print(f"Prix modifié : {ancien} -> {prix} {devise} ({url})")
        time.sleep(5)


if __name__ == "__main__":
    main()
```

Trois points volontaires :

- **L'historique est conservé.** Chaque relevé est une nouvelle ligne : vous pouvez voir une tendance.
- **L'absence de prix déclenche une alerte.** Le pire outil est celui qui affiche encore l'ancien prix.
- **Une pause entre les pages.** Vous êtes un visiteur, pas une charge.

Ses limites : pas de rendu JavaScript, une seule offre par page (vérifiez qu'il s'agit de la bonne variante), et des prix écrits sous une forme inattendue seront signalés en échec. La logique a été testée sur une page HTML fictive ; le script n'a pas été lancé sur une vraie boutique.

## Comment le lancer chaque jour ?

Sous Linux, avec `cron` :

```bash
0 7 * * * cd /home/moi/veille && python3 prix.py >> journal.txt 2>&1
```

Sous Windows, avec le Planificateur de tâches. Envoyez les alertes par e-mail ou messagerie une fois que les relevés sont fiables depuis quelques jours.

## Est-ce légal ?

Relever quelques prix publics pour s'informer est généralement moins sensible que collecter des données personnelles, mais trois limites existent. *Ceci n'est pas un avis juridique.*

- **Les conditions du site** peuvent interdire la collecte automatisée.
- **Le droit des bases de données.** En France, le producteur d'une base peut interdire l'extraction d'une partie substantielle de son contenu ([article L342-1 du Code de la propriété intellectuelle](https://www.wipo.int/wipolex/en/legislation/details/5589)), et les extractions répétées et systématiques de parties non substantielles peuvent aussi poser problème. Ne recopiez pas un catalogue.
- **La concurrence.** Observer des prix publics n'autorise pas à s'entendre avec un concurrent sur les prix.

Voir aussi [notre guide sur la légalité du web scraping](../web-scraping-legal/).

## Combien cela coûte-t-il ?

Les bibliothèques utilisées ici sont gratuites. Les coûts réels sont l'hébergement (un petit serveur, ou un ordinateur allumé), et surtout la **maintenance** : chaque refonte d'un site concurrent demande une correction. Prévoyez-la dès le devis.

[À COMPLÉTER PAR WESLEY : résultat d'un essai réel sur des pages autorisées (ou un site de démonstration), capture de l'historique, fourchette de prix du service s'il souhaite l'afficher.]

## FAQ

### À quelle fréquence relever les prix ?
Une fois par jour suffit pour la plupart des petits commerces. Augmentez seulement si vos concurrents changent leurs prix en cours de journée et que vous pouvez réagir.

### Et si le concurrent bloque les robots ?
Arrêtez-vous là. Contourner un blocage fait passer d'une veille ordinaire à une situation conflictuelle.

### Peut-on utiliser une IA pour extraire les prix ?
Oui, pour des pages très différentes entre elles, mais chaque appel coûte et un modèle peut se tromper de chiffre. Gardez des contrôles : devise attendue, variation maximale plausible.

### Le script fonctionne-t-il avec des prix en FCFA ?
Oui, si la page publie le prix en données structurées avec la devise `XOF`.

## Vous voulez une veille qui tourne sans vous ?

Si vous avez un besoin de ce type, vous pouvez [me contacter](../../contact/) : je vous dirai franchement si c'est faisable dans les règles, et si cela vaut la peine.

**Projet en préparation :** DataHarvest, un outil Django de collecte de données, n'est pas encore disponible. L'historique des prix, le respect de `robots.txt` et l'export font partie de ce qui est prévu. Le script de cet article en est indépendant.

## Sources

*Toutes les pages ci-dessous ont été consulté le 19 décembre 2026.*

- [Offer](https://schema.org/Offer), schema.org.
- [urllib.robotparser](https://docs.python.org/3/library/urllib.robotparser.html), documentation Python, Python Software Foundation.
- [Loi française sur les droits des producteurs de bases de données](https://www.wipo.int/wipolex/en/legislation/details/5589), WIPO Lex (à comparer avec la version en vigueur sur Légifrance).
