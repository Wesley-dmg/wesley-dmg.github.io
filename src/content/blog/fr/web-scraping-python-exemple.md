---
title: "Web scraping avec Python : un exemple complet, proprement"
description: "Un scraper Python complet : robots.txt, rythme limité, reprises, contrôle des données, test et export CSV pour Excel. Exécuté sur 50 pages."
date: 2026-12-15
updated: 2026-12-19
tags: ["web-scraping", "python", "beautifulsoup", "requests", "csv"]
language: fr
translationKey: web-scraping-python-exemple
image: ../../../assets/images/blog/web-scraping-python-exemple/cover.webp
imageAlt: "Illustration abstraite : un tableau de lignes de données collectées, dont l'en-tête est cerclé d'ambre"
draft: true
---

<!-- REMPLACER : image de couverture (cover.webp, illustration originale générée) par une capture du terminal et du fichier CSV ouvert dans Excel, faite par Wesley. Mettre à jour imageAlt. -->

**Pour une page dont les données sont déjà dans le HTML, Requests et BeautifulSoup suffisent.** Ce qui distingue un script jetable d'une collecte fiable, ce n'est pas la bibliothèque : ce sont les délais, les reprises, la lecture de `robots.txt`, le contrôle des résultats et un test.

Nous collectons le titre, le prix, la disponibilité et l'adresse des livres de [books.toscrape.com](https://books.toscrape.com/), une librairie fictive **conçue pour s'entraîner au scraping**.

Résultat de l'exécution de test du 15 décembre 2026 : **50 pages, 1 000 lignes, 118 secondes**, avec une seconde de pause entre les pages.

[À COMPLÉTER PAR WESLEY : relancer le script, mettre votre propre mesure, une capture du terminal et du fichier ouvert dans Excel, et le lien du dépôt GitHub public.]

## Que vérifier avant de coder ?

1. **Existe-t-il une API ou un export ?** C'est plus stable que de lire du HTML.
2. **Que disent le site et la loi ?** Voir [le web scraping est-il légal ?](../web-scraping-legal/)
3. **Les données sont-elles dans le HTML ?** Affichez le code source de la page. Si elles n'y sont pas, elles sont chargées par JavaScript : cherchez la requête JSON dans les outils du navigateur, et n'utilisez un navigateur automatisé (Playwright) qu'en dernier recours.

## Comment installer l'environnement ?

```bash
python -m venv .venv
.venv\Scripts\activate
pip install requests beautifulsoup4 pytest
```

Sous Linux ou macOS : `source .venv/bin/activate`. Dans l'identifiant `USER_AGENT` ci-dessous, mettez une adresse où l'on peut vous joindre.

## Le script complet (`collecte.py`)

<figure class="figure-wide">

![Chaîne du scraper d'exemple : lire robots.txt, télécharger la page avec délai et reprises, analyser le HTML, vérifier qu'il y a des lignes, écrire le CSV pour Excel ; une seconde de pause entre les pages, et un refus arrête la collecte](../../../assets/images/blog/web-scraping-python-exemple/pipeline-fr.svg)

<figcaption>Les cinq étapes du script, avec la pause entre les pages et l'arrêt en cas de refus.</figcaption>

</figure>

<!-- REMPLACER : schéma original généré (pipeline-fr.svg). -->

```python
"""Collecte les livres de books.toscrape.com (site d'entraînement) vers un CSV."""
import csv
import logging
import sys
import time
from urllib.parse import urljoin
from urllib.robotparser import RobotFileParser

import requests
from bs4 import BeautifulSoup
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

BASE = "https://books.toscrape.com/"
USER_AGENT = "demo-collecte/1.0 (+https://DOMAINE/contact)"
DELAY = 1.0  # secondes entre deux pages
CHAMPS = ["titre", "prix_gbp", "disponible", "url"]

log = logging.getLogger("collecte")


def make_session() -> requests.Session:
    session = requests.Session()
    session.headers["User-Agent"] = USER_AGENT
    retry = Retry(
        total=3,
        backoff_factor=1,  # attentes croissantes entre les essais
        status_forcelist=[429, 500, 502, 503, 504],
        allowed_methods=["GET"],
    )
    session.mount("https://", HTTPAdapter(max_retries=retry))
    return session


def load_robots(session: requests.Session) -> RobotFileParser:
    robots = RobotFileParser()
    response = session.get(urljoin(BASE, "robots.txt"), timeout=10)
    if 400 <= response.status_code < 500:
        robots.parse([])  # pas de fichier : aucune règle (RFC 9309)
    else:
        response.raise_for_status()  # erreur serveur : on s'abstient
        robots.parse(response.text.splitlines())
    return robots


def parse_page(html: str, page_url: str) -> tuple[list[dict], str | None]:
    soup = BeautifulSoup(html, "html.parser")
    rows = []
    for card in soup.select("article.product_pod"):
        link = card.select_one("h3 a")
        price = card.select_one(".price_color").get_text(strip=True)
        rows.append({
            "titre": link["title"],
            "prix_gbp": float(price.lstrip("£")),
            "disponible": "In stock" in card.select_one(".availability").get_text(),
            "url": urljoin(page_url, link["href"]),
        })
    next_link = soup.select_one("li.next a")
    return rows, urljoin(page_url, next_link["href"]) if next_link else None


def crawl(max_pages: int) -> list[dict]:
    session = make_session()
    robots = load_robots(session)
    url, rows, pages = BASE, [], 0
    while url and pages < max_pages:
        if not robots.can_fetch(USER_AGENT, url):
            log.warning("Refusé par robots.txt : %s", url)
            break
        response = session.get(url, timeout=(5, 20))
        response.raise_for_status()
        response.encoding = "utf-8"  # sinon « £ » est mal décodé
        page_rows, url = parse_page(response.text, response.url)
        if not page_rows:
            raise RuntimeError(f"Aucun produit sur {response.url} : la page a-t-elle changé ?")
        rows.extend(page_rows)
        pages += 1
        log.info("page %d : %d produits", pages, len(page_rows))
        if url:
            time.sleep(DELAY)
    return rows


def write_csv(rows: list[dict], path: str) -> None:
    with open(path, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=CHAMPS, delimiter=";")
        writer.writeheader()
        writer.writerows(rows)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(message)s")
    start = time.monotonic()
    data = crawl(max_pages=int(sys.argv[1]) if len(sys.argv) > 1 else 50)
    write_csv(data, "livres.csv")
    log.info("%d lignes en %.0f s", len(data), time.monotonic() - start)
```

```bash
python collecte.py 3     # essai sur trois pages
python collecte.py       # tout le catalogue
```

## Pourquoi ces choix ?

| Choix | Problème évité |
|---|---|
| `timeout` partout | Un script bloqué indéfiniment |
| `Retry` avec attente | Un échec à la première erreur passagère, ou un site martelé |
| Lecture de `robots.txt` | Ignorer un refus du site |
| Pause entre les pages | Charger le serveur des autres |
| `raise_for_status` | Traiter une page d'erreur comme des données |
| Erreur si zéro produit | Un fichier vide livré sans que personne le remarque |
| `utf-8-sig` et `;` | Accents abîmés et colonnes mélangées dans Excel en français |

Ici, `robots.txt` renvoie une erreur 404 : le fichier n'existe pas, ce que la norme RFC 9309 traite comme l'absence de règle. Une erreur 500, à l'inverse, signifie qu'on ne sait pas, et le script s'arrête.

## Comment tester sans toucher au site ?

Si le site change, mieux vaut le savoir par un test que par un client. On teste l'analyse sur un extrait fixe (`test_collecte.py`) :

```python
from collecte import parse_page

HTML = """
<article class="product_pod">
  <h3><a href="a-book_1/index.html" title="A Book">A Bo...</a></h3>
  <p class="price_color">£12.50</p>
  <p class="instock availability">In stock</p>
</article>
<li class="next"><a href="page-3.html">next</a></li>
"""


def test_parse_page():
    rows, next_url = parse_page(HTML, "https://books.toscrape.com/catalogue/page-2.html")
    assert rows == [{
        "titre": "A Book",
        "prix_gbp": 12.5,
        "disponible": True,
        "url": "https://books.toscrape.com/catalogue/a-book_1/index.html",
    }]
    assert next_url == "https://books.toscrape.com/catalogue/page-3.html"
```

```bash
pytest
```

### Comment ce code a-t-il été vérifié ?
Le script publié est identique à celui qui a été exécuté le 15 décembre 2026 (Python 3.12, requests 2.34.2, beautifulsoup4 4.15.0) : 50 pages, 1 000 lignes, 118 s. Pour le test, la fonction a été appelée directement ; **`pytest` lui-même n'a pas été lancé**.

[À COMPLÉTER PAR WESLEY : lancer `pytest` et noter le résultat.]

## Et pour un vrai projet ?

Il faut en général ajouter : une base de données pour garder l'historique, la détection des doublons, une planification, une alerte quand le nombre de lignes chute, et la règle « un refus (401, 403, CAPTCHA) arrête la collecte, on ne le contourne pas ».

Ces besoins sont ceux de DataHarvest, un outil de collecte de données avec Django **actuellement en préparation** : il n'est pas encore disponible.

## FAQ

### BeautifulSoup, Scrapy ou Playwright ?
BeautifulSoup pour quelques pages en HTML. Scrapy pour de grands volumes et des parcours complexes. Playwright quand le contenu n'existe qu'après exécution de JavaScript.

### Comment obtenir un fichier Excel ?
Le CSV ci-dessus s'ouvre dans Excel : le séparateur `;` et l'encodage `utf-8-sig` sont prévus pour cela.

### Que faire si je suis bloqué ?
Arrêtez, ralentissez, lisez les conditions, demandez l'accès ou une API. Contourner un blocage change la nature juridique de la collecte.

### ChatGPT ou Claude peuvent-ils écrire le scraper ?
Ils aident à écrire le code. La responsabilité de vérifier les sélecteurs, les résultats et les règles reste la vôtre.

## Besoin de ces données sans écrire le script ?

Voir la [page services](../../services/) ou [contactez-moi](../../contact/).

## Sources

Consultées le 15 décembre 2026.

- Zyte (Scrapinghub), [Scraping Sandbox : books.toscrape.com](https://books.toscrape.com/) et [toscrape.com](https://toscrape.com/).
- Python Software Foundation, [urllib.robotparser](https://docs.python.org/3/library/urllib.robotparser.html).
- IETF, [RFC 9309, Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html).
- urllib3, [Retry](https://urllib3.readthedocs.io/en/stable/reference/urllib3.util.html#urllib3.util.Retry).
- Requests, [documentation](https://requests.readthedocs.io/).
- Leonard Richardson, [Beautiful Soup documentation](https://www.crummy.com/software/BeautifulSoup/bs4/doc/).
