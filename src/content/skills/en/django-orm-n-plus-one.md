---
title: "Django ORM and N+1 queries"
description: "Find and fix N+1 queries and slow ORM code in Django: select_related, prefetch_related, only, bulk operations, annotations. Use when a view, serializer or admin page is slow or runs many queries."
date: 2026-12-19
tags: ["django", "orm", "performance"]
language: en
translationKey: django-orm-n-plus-one
category: python-django
kind: skill
license: "CC BY 4.0 (text), MIT (code)"
draft: false
---

Measure the number of queries first, then fix the cause. An N+1 happens when code runs one query for a list and one more query for each item to reach a related object.

## When to use

- A page, API endpoint or admin list is slow or its query count grows with the number of rows.
- Reviewing code that loops over a queryset and reads related objects.

## Instructions

1. **Measure.** In a test, wrap the call with `django_assert_num_queries` (pytest-django) or `assertNumQueries` (Django `TestCase`). In development, inspect `django.db.connection.queries` with `DEBUG = True`.
2. **Foreign key or one-to-one forward access:** use `select_related("author")`. It joins in one query.
3. **Many-to-many or reverse foreign key:** use `prefetch_related("tags")`. It runs one extra query and joins in Python.
4. **Customise prefetching** with `Prefetch("comments", queryset=Comment.objects.filter(visible=True), to_attr="visible_comments")`.
5. **Load less.** Use `only()` or `defer()` for wide models, `values()` or `values_list()` when you do not need model instances.
6. **Let the database compute.** Replace Python loops with `annotate()` and aggregates such as `Count`, `Sum`, and use `F()` expressions for updates in place.
7. **Counting.** Use `.exists()` instead of `if queryset:` and `.count()` instead of `len(queryset)` when you do not need the rows.
8. **Writing in bulk.** Use `bulk_create()` and `bulk_update()` (with `batch_size`) instead of saving in a loop.
9. **Large reads.** Use `.iterator(chunk_size=...)` to avoid loading everything in memory.
10. **Where N+1 hides:** serializers with nested fields, templates that follow relations, `__str__` methods that touch a relation, admin `list_display` (use `list_select_related`).
11. **Lock the fix** with a test that asserts the query count.

## Pitfalls

- `prefetch_related` results are discarded if you then call `.filter()`, `.order_by()` or similar on the related manager: that runs a new query. Put the condition in a `Prefetch` object instead.
- `select_related` on a nullable foreign key uses a left join; that is fine, but chain it only along single-valued relations.
- `only()` followed by access to a deferred field triggers one query per object: another N+1.
- `.count()` on an already loaded queryset is wasteful; `len()` is correct there.
- Do not add an index blindly: read the query plan (`explain()`) first.

## Sources

- Django, Database access optimization: https://docs.djangoproject.com/en/stable/topics/db/optimization/
- Django, QuerySet API reference (`select_related`, `prefetch_related`, `Prefetch`, `iterator`, `bulk_create`): https://docs.djangoproject.com/en/stable/ref/models/querysets/
- Django, Making queries: https://docs.djangoproject.com/en/stable/topics/db/queries/
- Django, Query expressions: https://docs.djangoproject.com/en/stable/ref/models/expressions/
- Django, Testing tools (`assertNumQueries`): https://docs.djangoproject.com/en/stable/topics/testing/tools/
- pytest-django, Helpers (`django_assert_num_queries`): https://pytest-django.readthedocs.io/en/latest/helpers.html
