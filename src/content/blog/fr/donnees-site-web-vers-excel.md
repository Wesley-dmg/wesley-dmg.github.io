---
title: "Récupérer les données d'un site web vers Excel : 4 méthodes"
description: "Copier-coller, Power Query, Google Sheets ou Python : comment choisir, les étapes, l'actualisation et les erreurs courantes."
date: 2026-12-19
updated: 2026-12-19
tags: ["excel", "power-query", "google-sheets", "python", "extraction-de-données"]
language: fr
translationKey: website-data-to-excel
image: ../../../assets/images/blog/website-data-to-excel/cover.png
imageAlt: "Quatre méthodes pour obtenir un fichier Excel : copier-coller, Power Query, Google Sheets et Python avec pandas"
draft: true
---

**Pour un tableau affiché sur une page publique, essayez d'abord Excel : onglet Données, « À partir du web », collez l'adresse, choisissez le tableau, puis « Charger ».** Si Excel ne voit rien, la page construit probablement son contenu avec JavaScript ou demande une connexion : il faudra un autre outil.

<!-- REMPLACER : remplacer ce schéma par une capture de Power Query et du fichier obtenu. -->
<figure class="figure-wide">

![Schéma des quatre méthodes qui mènent à un fichier Excel : copier-coller, Power Query, Google Sheets, Python avec pandas.](../../../assets/images/blog/website-data-to-excel/diagram.png)

<figcaption>Quatre chemins vers le même fichier : du plus simple au plus automatisable.</figcaption>

</figure>

## Quelle méthode choisir ?

| Situation | Méthode |
|---|---|
| Une fois, un petit tableau | Copier-coller |
| Un tableau à actualiser régulièrement | Excel (Power Query) |
| Travail partagé en ligne | Google Sheets |
| Plusieurs pages, nettoyage, automatisation | Python |
| Le site propose un export ou une API | Utilisez-le : c'est le plus fiable |

Regardez toujours s'il existe un bouton « Exporter » ou un fichier CSV avant de chercher plus compliqué.

## Méthode 1 : copier-coller

Sélectionnez le tableau, copiez, puis dans Excel utilisez le collage spécial en texte si la mise en forme gêne. Contrôlez les dates et les nombres : Excel peut les interpréter autrement que la page.

## Méthode 2 : le connecteur web d'Excel

1. Onglet **Données** → **À partir du web** (ou **Obtenir les données** → **À partir d'autres sources** → **À partir du web**).
2. Collez l'adresse de la page.
3. Dans le navigateur, choisissez le tableau détecté.
4. Cliquez sur **Transformer les données** pour nettoyer, ou sur **Charger**.

Les libellés peuvent varier selon votre version ([aide Microsoft](https://support.microsoft.com/fr-fr/Excel/import-data-from-the-web)).

**Aucun tableau proposé ?** Utilisez **Ajouter une table à l'aide d'exemples** : vous saisissez quelques valeurs visibles sur la page et Power Query cherche le reste ([documentation](https://learn.microsoft.com/power-query/connectors/web/web-by-example)). Vérifiez le résultat : la déduction peut se tromper.

**Pour mettre à jour**, actualisez la connexion (onglet Données). Une actualisation qui réussit ne garantit pas que la page n'a pas changé de structure : surveillez le nombre de lignes.

## Méthode 3 : Google Sheets

```text
=IMPORTHTML("https://exemple.com/page"; "table"; 1)
```

Le deuxième argument vaut `"table"` ou `"list"` (tableau ou liste), le troisième est le numéro, à partir de 1 ([aide Google](https://support.google.com/docs/answer/3093339?hl=fr)). Pour viser un élément précis, [`IMPORTXML`](https://support.google.com/docs/answer/3093342?hl=fr) accepte une requête XPath. Le séparateur d'arguments (`;` ou `,`) dépend des paramètres régionaux de la feuille. Téléchargez ensuite en `.xlsx` si nécessaire.

## Méthode 4 : Python

```bash
pip install pandas lxml openpyxl
```

```python
from io import StringIO
from urllib.request import Request, urlopen

import pandas as pd

URL = "https://fr.wikipedia.org/wiki/Liste_des_pays_par_population"

requete = Request(URL, headers={"User-Agent": "demo-excel/1.0"})
html = urlopen(requete, timeout=30).read().decode("utf-8")

tableaux = pd.read_html(StringIO(html))
print(len(tableaux), "tableaux trouvés")

df = tableaux[0]  # changez l'indice pour choisir le bon
df.to_excel("donnees.xlsx", index=False, sheet_name="Données")
```

`pandas.read_html` renvoie **la liste** de tous les tableaux de la page ([documentation](https://pandas.pydata.org/docs/reference/api/pandas.read_html.html)). Si les nombres utilisent la virgule décimale, ajoutez `decimal=","` et `thousands=" "`, puis contrôlez quelques valeurs. Attention : [`to_excel`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_excel.html) écrase un fichier existant.

## Pourquoi ça ne marche pas ?

| Symptôme | Cause probable | Que faire |
|---|---|---|
| Aucun tableau | La page utilise JavaScript, ou des blocs au lieu d'un tableau | Ajouter par exemples ; sinon automatiser un navigateur |
| Page de connexion importée | Contenu privé | Chercher un export officiel dans votre compte |
| Erreur 403 | Le site refuse les robots | Ne pas forcer : demander l'accès ou les données |
| Seulement 20 lignes | Pagination | Boucler sur les pages en Python, avec des pauses |
| Nombres en texte | Séparateurs ou symboles monétaires | Définir le type et les paramètres régionaux |
| Accents abîmés | Mauvais encodage | Forcer UTF-8 à l'importation |

## Quelles sont les limites d'Excel ?

Une feuille contient au maximum [1 048 576 lignes et 16 384 colonnes](https://support.microsoft.com/fr-fr/excel/excel-specifications-and-limits). Bien avant cela, un fichier lourd devient pénible : au-delà de quelques centaines de milliers de lignes, pensez à une base de données.

## Ai-je le droit ?

Lire une page n'autorise pas tout. Regardez les conditions du site, évitez les données personnelles, et ne republiez pas un catalogue entier. Voir [le web scraping est-il légal ?](../web-scraping-legal/)

[À COMPLÉTER PAR WESLEY : exécuter le script sur la page d'exemple, ajouter une capture du fichier obtenu et une capture de Power Query.]

## FAQ

### Peut-on automatiser sans programmer ?
Oui, pour un tableau simple : l'actualisation de Power Query ou `IMPORTHTML` suffisent souvent.

### La macro VBA est-elle une bonne solution ?
Les anciens exemples pilotent Internet Explorer, qui n'est plus une base fiable. Préférez Power Query ou Python.

### Comment récupérer des données sur plusieurs pages ?
Si l'adresse change avec le numéro de page, une boucle en Python le fait proprement. Ajoutez une pause entre deux requêtes.

### Puis-je le faire avec une IA ?
Des outils le proposent. Contrôlez toujours un échantillon : une valeur inventée ou décalée passe facilement inaperçue dans un grand tableau.

## Besoin d'un export propre et régulier ?

Si vous avez un besoin de ce type, vous pouvez [me contacter](../../contact/) : je vous dirai franchement si c'est faisable dans les règles, et si cela vaut la peine.

**Projet en préparation :** DataHarvest, un outil Django de collecte, de nettoyage et d'export de données, n'est pas encore disponible.

## Sources

*Toutes les pages ci-dessous ont été consulté le 19 décembre 2026. Les libellés des menus varient selon la version d'Excel.*

- [Importer des données à partir du web](https://support.microsoft.com/fr-fr/Excel/import-data-from-the-web), assistance Microsoft.
- [Web by example](https://learn.microsoft.com/power-query/connectors/web/web-by-example), Microsoft Learn.
- [Spécifications et limites d'Excel](https://support.microsoft.com/fr-fr/excel/excel-specifications-and-limits), assistance Microsoft.
- [IMPORTHTML](https://support.google.com/docs/answer/3093339?hl=fr) et [IMPORTXML](https://support.google.com/docs/answer/3093342?hl=fr), aide Google Docs.
- [pandas.read_html](https://pandas.pydata.org/docs/reference/api/pandas.read_html.html) et [DataFrame.to_excel](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_excel.html), documentation pandas.
