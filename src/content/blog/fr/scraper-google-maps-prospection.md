---
title: "Scraper Google Maps pour prospecter : méthode et limites"
description: "Ce que les conditions de Google et la loi (France, Bénin) permettent, ce que l'API Places interdit de stocker, et une méthode propre avec un script Python."
date: 2026-12-19
updated: 2026-12-19
tags: ["web-scraping", "google-maps", "prospection", "rgpd", "bénin"]
language: fr
translationKey: google-maps-prospecting
image: ../../../assets/images/blog/google-maps-prospecting/cover.png
imageAlt: "Schéma en quatre étapes : OpenStreetMap, API Overpass, fichier CSV avec l'adresse de la source, liste d'opposition"
draft: true
---

**Réponse courte : aspirer Google Maps en masse pour constituer un fichier de prospection est contraire aux règles de Google, et l'API officielle ne vous autorise pas non plus à stocker les noms et les numéros dans votre propre base.** Vous pouvez en revanche prospecter proprement : partir de données ouvertes ou des sites des entreprises elles-mêmes, garder la trace de chaque source, et respecter le droit d'opposition (ou obtenir le consentement, selon le pays).

*Règles relevées le 15 décembre 2026 et revérifiées en partie le 19 décembre 2026. Cet article n'est pas un avis juridique.*

<!-- REMPLACER : remplacer ce schéma par une illustration ou une capture de votre propre fichier CSV (sans numéros réels). -->
<figure class="figure-wide">

![Schéma de la méthode proposée : OpenStreetMap (licence ODbL), interrogé par l'API Overpass, donne un fichier CSV qui garde l'adresse de la source, puis une liste d'opposition est consultée avant tout envoi.](../../../assets/images/blog/google-maps-prospecting/diagram.png)

<figcaption>La méthode propre : une source réutilisable, une trace de l'origine de chaque ligne, une liste d'opposition.</figcaption>

</figure>

## A-t-on le droit de scraper Google Maps ?

Il faut séparer deux questions : les règles de Google, et la loi sur les données personnelles.

**Les règles de Google.** Les [conditions supplémentaires de Google Maps](https://maps.google.com/help/terms_maps/) (modifiées le 27 janvier 2026) interdisent le téléchargement massif et la création de flux en bloc (point 2.3). Elles interdisent aussi d'utiliser Maps pour créer ou enrichir une base d'annuaire, une liste d'envoi ou de démarchage destinée à un service qui remplace Maps ou lui ressemble beaucoup (point 2.4). Cette dernière précision compte : le point 2.4 ne vise pas toute liste, mais le point 2.3 reste, lui, très large.

**La loi.** Le numéro d'une société anonyme n'est pas traité comme celui d'un artisan qui utilise son portable personnel. Dès qu'une information identifie une personne, les règles sur les données personnelles s'appliquent, même si elle est affichée publiquement.

En France, la CNIL indique que le [moissonnage n'est pas interdit en lui-même mais s'analyse au cas par cas](https://www.cnil.fr/fr/focus-interet-legitime-collecte-par-moissonnage) (fiche du 19 juin 2025). Elle est rédigée pour les jeux de données d'entraînement de l'IA : l'appliquer à la prospection est un raisonnement par analogie. Ses exigences restent un bon cahier des charges : définir les critères de collecte à l'avance, écarter les données inutiles, et exclure les sites qui s'opposent à la collecte par `robots.txt` ou CAPTCHA.

## Que permet l'API Google Places ?

C'est la voie officielle pour interroger Maps, mais elle n'est pas faite pour fabriquer un fichier de prospection.

| Point | Règle au 15 décembre 2026 |
|---|---|
| Résultats par recherche textuelle | [60 au maximum](https://developers.google.com/maps/documentation/places/web-service/text-search), par pages de 20 |
| Téléphone et site web | Déclenchent le tarif « Text Search Enterprise » |
| [Prix](https://developers.google.com/maps/billing-and-pricing/pricing) de ce tarif | 1 000 appels gratuits par mois, puis 35 $ les 1 000 (jusqu'à 100 000) |
| [Stockage](https://developers.google.com/maps/documentation/places/web-service/policies) | L'identifiant `place_id` peut être conservé ; latitude et longitude 30 jours ; pas de copie des noms et adresses |

Autrement dit : l'API convient pour **afficher** des résultats dans une application, ou pour repérer des établissements et retrouver leur fiche plus tard grâce au `place_id`. Elle ne convient pas pour exporter « nom + téléphone » vers Excel et s'en servir ensuite.

## Et les outils qui promettent d'exporter Maps en un clic ?

Extensions et services en ligne fonctionnent souvent, techniquement. Mais l'outil ne change rien aux conditions de Google ni à vos obligations envers les personnes contactées : c'est vous qui utilisez le fichier. Avant d'acheter, demandez d'où viennent les données, à quelle date elles ont été relevées, et comment une personne peut demander leur suppression.

## Quelle méthode propre pour trouver des prospects ?

1. **Écrire la cible** : métier, ville, et la raison pour laquelle votre offre concerne son activité.
2. **Partir d'une source réutilisable** : [OpenStreetMap](https://www.openstreetmap.org/copyright) (données sous licence ODbL, avec attribution), un registre ou annuaire officiel qui autorise la réutilisation, ou le site de l'entreprise.
3. **Compléter à la source** : la page « Contact » du site de l'entreprise, en respectant son `robots.txt`.
4. **Noter pour chaque ligne** l'URL d'origine et la date.
5. **Préférer les adresses génériques** (`contact@`, `info@`).
6. **Tenir une liste d'opposition** et la consulter avant chaque envoi.

## Un exemple qui fonctionne : les pharmacies de Cotonou

Ce script interroge OpenStreetMap par l'API Overpass, sans clé et sans bibliothèque à installer.

```python
import csv
import json
import urllib.parse
import urllib.request

QUERY = """
[out:json][timeout:60];
area["name"="Cotonou"]["boundary"="administrative"]->.ville;
nwr["amenity"="pharmacy"](area.ville);
out tags center;
"""

req = urllib.request.Request(
    "https://overpass-api.de/api/interpreter",
    data=urllib.parse.urlencode({"data": QUERY}).encode(),
    headers={"User-Agent": "demo-prospection/1.0"},
)
with urllib.request.urlopen(req, timeout=90) as response:
    elements = json.load(response)["elements"]

with open("pharmacies.csv", "w", newline="", encoding="utf-8-sig") as f:
    writer = csv.writer(f, delimiter=";")
    writer.writerow(["nom", "telephone", "site", "source"])
    for element in elements:
        tags = element.get("tags", {})
        writer.writerow([
            tags.get("name", ""),
            tags.get("phone") or tags.get("contact:phone", ""),
            tags.get("website") or tags.get("contact:website", ""),
            f"https://www.openstreetmap.org/{element['type']}/{element['id']}",
        ])

print(len(elements), "établissements écrits dans pharmacies.csv")
```

Lancé le 15 décembre 2026, il a renvoyé **80 établissements, dont 6 avec un numéro de téléphone et aucun avec un site web**. C'est la limite à connaître : les données ouvertes donnent une bonne liste de départ, mais les coordonnées manquent souvent et il faut les vérifier. Le serveur public Overpass est partagé : ses [consignes](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html) demandent un usage modéré.

[À COMPLÉTER PAR WESLEY : relancer le script, ajouter une capture du CSV, et dire comment il complète les numéros manquants.]

## Peut-on ensuite envoyer des e-mails, des SMS ou appeler ?

Cela dépend du pays du destinataire.

| Destinataire | E-mail ou SMS | Appel téléphonique |
|---|---|---|
| **France, professionnel** | [Opposition possible](https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique), information préalable, message lié à sa profession | [Droit d'opposition](https://www.cnil.fr/fr/prospection-commerciale-par-telephone-hors-automate-dappel-quelles-sont-les-regles) |
| **France, particulier** | Consentement préalable | Consentement préalable depuis le 11 août 2026 |
| **Bénin, personne physique** | Consentement préalable, sauf client existant sous conditions | Voir ci-dessous |
| **Bénin, personne morale** | Sans consentement seulement si les coordonnées sont impersonnelles | Voir ci-dessous |

Au Bénin, la [loi n° 2017-20 portant code du numérique](https://www.afapdp.org/wp-content/uploads/2018/06/Benin-Loi-2017-20-Portant-code-du-numerique-en-Republique-du-Benin.pdf) interdit à l'article 332 la prospection directe par communications électroniques, fax, e-mail ou SMS sans consentement préalable, et c'est à l'expéditeur de prouver ce consentement. L'article 333 prévoit les exceptions résumées ci-dessus. Pour les appels classiques, faites confirmer votre cas par un juriste ou par l'APDP.

Conséquence pratique : **au Bénin, un numéro trouvé sur une carte ne vous autorise pas à envoyer une campagne WhatsApp ou SMS.**

## FAQ

### Le scraping de Google Maps est-il illégal ?
Il est contraire aux conditions de Google. Sa légalité dépend ensuite des données collectées, du pays et de l'usage. Une collecte massive de coordonnées personnelles sans information des personnes est la situation la plus risquée.

### Combien coûte l'API Places pour 5 000 recherches avec téléphone ?
Avec le tarif relevé ci-dessus : 1 000 gratuites, puis 4 000 × 35 $ / 1 000, soit 140 $ pour le mois. Cela ne vous donne pas le droit de conserver les numéros.

### Puis-je garder les résultats de l'API dans un fichier Excel ?
Pas les noms, adresses ou numéros : la politique de Places n'exempte que l'identifiant `place_id` (et, temporairement, les coordonnées géographiques).

### Quelle alternative gratuite à Google Maps ?
OpenStreetMap, avec une couverture très variable selon les villes, comme le montre l'exemple ci-dessus.

## Besoin d'une liste de prospects construite proprement ?

Si vous avez un besoin de ce type, vous pouvez [me contacter](../../contact/) : je vous dirai franchement si c'est faisable dans les règles, et si cela vaut la peine.

**Projet en préparation :** DataHarvest, un outil Django de collecte de données, n'est pas encore disponible. Il doit respecter `robots.txt`, nettoyer et exporter les données, sans contourner les protections des sites.

[À COMPLÉTER PAR WESLEY : exemple de livrable avant publication ; actualiser le statut de DataHarvest quand son code existera.]

## Sources

*Toutes les pages ci-dessous ont été consulté le 19 décembre 2026.*

- [Conditions supplémentaires de Google Maps](https://maps.google.com/help/terms_maps/), Google.
- [Places API : politiques](https://developers.google.com/maps/documentation/places/web-service/policies), [Text Search](https://developers.google.com/maps/documentation/places/web-service/text-search) et [tarifs](https://developers.google.com/maps/billing-and-pricing/pricing), Google Maps Platform.
- [Moissonnage et intérêt légitime](https://www.cnil.fr/fr/focus-interet-legitime-collecte-par-moissonnage), CNIL (fiche du 19 juin 2025).
- [La prospection commerciale par courrier électronique](https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique) et [par téléphone](https://www.cnil.fr/fr/prospection-commerciale-par-telephone-hors-automate-dappel-quelles-sont-les-regles), CNIL.
- [Loi n° 2017-20 portant code du numérique en République du Bénin](https://www.afapdp.org/wp-content/uploads/2018/06/Benin-Loi-2017-20-Portant-code-du-numerique-en-Republique-du-Benin.pdf), AFAPDP (articles 332 et 333).
- [Droits d'auteur et licence](https://www.openstreetmap.org/copyright), OpenStreetMap Foundation.
- [Consignes d'usage d'Overpass](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html), documentation Overpass API.
