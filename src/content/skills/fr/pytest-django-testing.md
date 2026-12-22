---
title: "pytest pour Django"
description: "Écrire des tests pytest rapides et fiables pour un projet Django avec pytest-django : fixtures, accès à la base, parametrize, nombre de requêtes. À utiliser pour ajouter des tests ou corriger des tests instables."
date: 2026-12-19
tags: ["pytest", "django", "tests"]
language: fr
translationKey: pytest-django-testing
category: python-django
kind: skill
license: "CC BY 4.0 (texte), MIT (code)"
draft: false
---

Écrire de petits tests qui n'échouent que pour une raison, s'exécutent vite et ne touchent jamais le réseau. Préférer les fixtures et la paramétrisation à la répétition de code de mise en place.

## Quand l'utiliser

- Du nouveau code a besoin de tests, ou une suite de tests est lente, instable ou difficile à lire.
- Le projet utilise (ou devrait utiliser) `pytest` avec `pytest-django`.

## Instructions

1. **Configurer une fois.** Définir `DJANGO_SETTINGS_MODULE` dans `pytest.ini` ou `pyproject.toml` (`[tool.pytest.ini_options]`). Utiliser un module de réglages de test dédié si besoin.
2. **L'accès à la base est sur demande.** Marquer un test avec `@pytest.mark.django_db` (ou demander la fixture `db`) quand il a besoin de la base. Les autres restent rapides.
3. **Utiliser les fixtures fournies :** `client` (client de test Django), `admin_client`, `rf` (fabrique de requêtes), `settings` (modifie un réglage pour un test, restauré ensuite), `mailoutbox` (e-mails envoyés), `django_assert_num_queries` et `django_assert_max_num_queries`.
4. **Structurer chaque test : préparer, agir, vérifier.** Un comportement par test, avec un nom qui le dit : `test_order_total_includes_shipping`.
5. **Partager la mise en place avec des fixtures** dans `conftest.py`. Les garder petites et composables ; choisir la portée la plus étroite possible (`function` par défaut).
6. **Paramétrer** avec `@pytest.mark.parametrize` plutôt que copier un test ou boucler à l'intérieur.
7. **Isoler le monde extérieur.** Remplacer appels réseau, horloges et services externes par `monkeypatch` ou un faux objet. Un test doit passer hors ligne.
8. **Surveiller les performances.** Pour les vues de liste et les sérialiseurs, vérifier le nombre de requêtes avec `django_assert_num_queries` : une régression N+1 fait échouer le test.
9. **Vitesse.** Réutiliser la base de test avec `--reuse-db` ; exécuter en parallèle avec `pytest-xdist` (`-n auto`).

## Exemple

```python
import pytest

@pytest.mark.django_db
@pytest.mark.parametrize("quantity, expected", [(1, 10), (3, 30)])
def test_cart_total(client, quantity, expected, product_factory):
    product = product_factory(price=10)
    client.post("/cart/add/", {"product": product.pk, "quantity": quantity})
    assert client.get("/cart/").context["total"] == expected
```

## Pièges

- Un test qui touche la base sans la marque échoue avec « Database access not allowed ». Ajouter la marque ; ne pas désactiver la protection partout.
- `--reuse-db` conserve l'ancien schéma après l'ajout d'une migration : lancer une fois avec `--create-db`.
- `--nomigrations` est plus rapide mais peut cacher une migration cassée. Garder une exécution d'intégration continue qui applique les vraies migrations.
- Des fixtures qui renvoient des objets mutables partagés entre tests causent des échecs dépendant de l'ordre. Construire des objets neufs à chaque test.
- Vérifier le SQL exact ou l'ordre d'un dictionnaire rend les tests fragiles ; vérifier le comportement.
- Ne jamais appeler depuis un test une API payante ou limitée en débit.

## Sources

- pytest, How to use fixtures : https://docs.pytest.org/en/stable/how-to/fixtures.html
- pytest, How to parametrize fixtures and test functions : https://docs.pytest.org/en/stable/how-to/parametrize.html
- pytest, How to monkeypatch/mock modules and environments : https://docs.pytest.org/en/stable/how-to/monkeypatch.html
- pytest-django, Helpers (fixtures et marques) : https://pytest-django.readthedocs.io/en/latest/helpers.html
- pytest-django, Database access : https://pytest-django.readthedocs.io/en/latest/database.html
- pytest-django, Configuring Django settings : https://pytest-django.readthedocs.io/en/latest/configuring_django.html
- Django, Testing tools : https://docs.djangoproject.com/en/stable/topics/testing/tools/
