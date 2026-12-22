---
title: "pytest for Django"
description: "Write fast, reliable pytest tests for a Django project with pytest-django: fixtures, database access, parametrize, query counts. Use when adding tests or fixing flaky ones."
date: 2026-12-19
tags: ["pytest", "django", "testing"]
language: en
translationKey: pytest-django-testing
category: python-django
kind: skill
license: "CC BY 4.0 (text), MIT (code)"
draft: false
---

Write small tests that fail for one reason, run fast, and never touch the network. Prefer fixtures and parametrisation over repeated setup.

## When to use

- New code needs tests, or a test suite is slow, flaky, or hard to read.
- The project uses (or should use) `pytest` with `pytest-django`.

## Instructions

1. **Configure once.** Set `DJANGO_SETTINGS_MODULE` in `pytest.ini` or `pyproject.toml` (`[tool.pytest.ini_options]`). Use a dedicated test settings module if needed.
2. **Database access is opt-in.** Mark a test with `@pytest.mark.django_db` (or request the `db` fixture) when it needs the database. Tests that do not need it stay fast.
3. **Use the provided fixtures:** `client` (Django test client), `admin_client`, `rf` (request factory), `settings` (override a setting for one test, restored afterwards), `mailoutbox` (sent emails), `django_assert_num_queries` and `django_assert_max_num_queries`.
4. **Structure each test as arrange, act, assert.** One behaviour per test, and a name that says it: `test_order_total_includes_shipping`.
5. **Share setup with fixtures** in `conftest.py`. Keep fixtures small and composable; choose the narrowest scope that works (`function` by default).
6. **Parametrise** with `@pytest.mark.parametrize` rather than copying a test or looping inside it.
7. **Isolate the outside world.** Replace network calls, clocks and external services with `monkeypatch` or a fake. A test must pass offline.
8. **Guard performance.** For list views and serializers, assert the query count with `django_assert_num_queries` so an N+1 regression fails the test.
9. **Speed.** Reuse the test database with `--reuse-db`; run in parallel with `pytest-xdist` (`-n auto`).

## Example

```python
import pytest

@pytest.mark.django_db
@pytest.mark.parametrize("quantity, expected", [(1, 10), (3, 30)])
def test_cart_total(client, quantity, expected, product_factory):
    product = product_factory(price=10)
    client.post("/cart/add/", {"product": product.pk, "quantity": quantity})
    assert client.get("/cart/").context["total"] == expected
```

## Pitfalls

- A test that touches the database without the mark fails with "Database access not allowed". Add the mark; do not disable the guard globally.
- `--reuse-db` keeps an old schema after you add a migration: run once with `--create-db`.
- `--nomigrations` is faster but can hide a broken migration. Keep one CI run that applies real migrations.
- Fixtures that return mutable objects shared across tests cause order-dependent failures. Build fresh objects per test.
- Asserting on exact SQL or on dictionary ordering makes tests brittle; assert on behaviour.
- Never call a paid or rate-limited API from a test.

## Sources

- pytest, How to use fixtures: https://docs.pytest.org/en/stable/how-to/fixtures.html
- pytest, How to parametrize fixtures and test functions: https://docs.pytest.org/en/stable/how-to/parametrize.html
- pytest, How to monkeypatch/mock modules and environments: https://docs.pytest.org/en/stable/how-to/monkeypatch.html
- pytest-django, Helpers (fixtures and marks): https://pytest-django.readthedocs.io/en/latest/helpers.html
- pytest-django, Database access: https://pytest-django.readthedocs.io/en/latest/database.html
- pytest-django, Configuring Django settings: https://pytest-django.readthedocs.io/en/latest/configuring_django.html
- Django, Testing tools: https://docs.djangoproject.com/en/stable/topics/testing/tools/
