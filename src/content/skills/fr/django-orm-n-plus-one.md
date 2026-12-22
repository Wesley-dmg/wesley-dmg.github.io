---
title: "ORM Django et requêtes N+1"
description: "Repérer et corriger les requêtes N+1 et le code ORM lent dans Django : select_related, prefetch_related, only, opérations en masse, annotations. À utiliser quand une vue, un sérialiseur ou une page d'admin est lent ou lance beaucoup de requêtes."
date: 2026-12-19
tags: ["django", "orm", "performance"]
language: fr
translationKey: django-orm-n-plus-one
category: python-django
kind: skill
license: "CC BY 4.0 (texte), MIT (code)"
draft: false
---

Mesurer d'abord le nombre de requêtes, puis corriger la cause. Un N+1 survient quand le code lance une requête pour une liste, puis une requête de plus pour chaque élément afin d'atteindre un objet lié.

## Quand l'utiliser

- Une page, un point d'accès d'API ou une liste d'admin est lent, ou son nombre de requêtes croît avec le nombre de lignes.
- Relecture de code qui boucle sur un queryset et lit des objets liés.

## Instructions

1. **Mesurer.** Dans un test, entourer l'appel avec `django_assert_num_queries` (pytest-django) ou `assertNumQueries` (`TestCase` de Django). En développement, inspecter `django.db.connection.queries` avec `DEBUG = True`.
2. **Accès direct par clé étrangère ou relation un-à-un :** utiliser `select_related("author")`. Une seule requête avec jointure.
3. **Plusieurs-à-plusieurs ou clé étrangère inverse :** utiliser `prefetch_related("tags")`. Une requête de plus, la jointure se fait en Python.
4. **Personnaliser le préchargement** avec `Prefetch("comments", queryset=Comment.objects.filter(visible=True), to_attr="visible_comments")`.
5. **Charger moins.** `only()` ou `defer()` pour les modèles larges, `values()` ou `values_list()` quand les instances de modèle ne sont pas nécessaires.
6. **Laisser la base calculer.** Remplacer les boucles Python par `annotate()` et des agrégats comme `Count`, `Sum`, et utiliser des expressions `F()` pour mettre à jour sur place.
7. **Compter.** Utiliser `.exists()` plutôt que `if queryset:` et `.count()` plutôt que `len(queryset)` quand les lignes ne sont pas nécessaires.
8. **Écrire en masse.** Utiliser `bulk_create()` et `bulk_update()` (avec `batch_size`) plutôt qu'enregistrer dans une boucle.
9. **Grandes lectures.** Utiliser `.iterator(chunk_size=...)` pour ne pas tout charger en mémoire.
10. **Où se cache le N+1 :** sérialiseurs avec champs imbriqués, gabarits qui suivent des relations, méthodes `__str__` qui touchent une relation, `list_display` de l'admin (utiliser `list_select_related`).
11. **Verrouiller la correction** avec un test qui vérifie le nombre de requêtes.

## Pièges

- Les résultats de `prefetch_related` sont perdus si l'on appelle ensuite `.filter()`, `.order_by()` ou équivalent sur le gestionnaire de la relation : cela lance une nouvelle requête. Mettre la condition dans un objet `Prefetch`.
- `select_related` sur une clé étrangère nullable utilise une jointure externe gauche ; c'est correct, mais ne l'enchaîner que sur des relations à valeur unique.
- `only()` suivi de l'accès à un champ différé déclenche une requête par objet : un autre N+1.
- `.count()` sur un queryset déjà chargé est inutile ; `len()` est correct dans ce cas.
- Ne pas ajouter un index au hasard : lire d'abord le plan de requête (`explain()`).

## Sources

- Django, Database access optimization : https://docs.djangoproject.com/en/stable/topics/db/optimization/
- Django, QuerySet API reference (`select_related`, `prefetch_related`, `Prefetch`, `iterator`, `bulk_create`) : https://docs.djangoproject.com/en/stable/ref/models/querysets/
- Django, Making queries : https://docs.djangoproject.com/en/stable/topics/db/queries/
- Django, Query expressions : https://docs.djangoproject.com/en/stable/ref/models/expressions/
- Django, Testing tools (`assertNumQueries`) : https://docs.djangoproject.com/en/stable/topics/testing/tools/
- pytest-django, Helpers (`django_assert_num_queries`) : https://pytest-django.readthedocs.io/en/latest/helpers.html
