---
title: "Safe Django migrations"
description: "Write and review Django migrations that do not lock tables or break running code. Use when adding, renaming or removing model fields, creating indexes, or writing data migrations."
date: 2026-12-19
tags: ["django", "migrations", "postgresql"]
language: en
translationKey: django-safe-migrations
category: python-django
kind: skill
license: "CC BY 4.0 (text), MIT (code)"
draft: false
---

Change the database schema in small, reversible steps that are safe while the previous version of the code is still running. Always read what a migration will actually execute before approving it.

## When to use

- A model change needs a migration, or an existing migration is being reviewed.
- A deploy must not cause downtime, or a table is large.

## Instructions

1. **Generate, then read.** Run `python manage.py makemigrations`, open the file, and run `python manage.py sqlmigrate <app> <number>` to see the SQL. Check that no unexpected table rewrite or lock is implied.
2. **Keep CI honest.** Run `python manage.py makemigrations --check --dry-run`; it fails when a model change has no migration.
3. **Use expand then contract** for anything that old code could break on:
   - Add the new column as nullable (or with a default). Deploy code that writes both old and new.
   - Backfill existing rows in batches.
   - Add the `NOT NULL` or unique constraint once data is clean.
   - Remove the old column in a later release, after no running code reads it.
4. **Renames.** `RenameField` or `RenameModel` breaks code that is still running during the deploy. Prefer add, copy, switch reads, drop.
5. **Data migrations.** Use `RunPython` with `apps.get_model(...)`, never import the real model class. Always give a reverse function (`migrations.RunPython.noop` if there is nothing to undo). Process big tables in batches.
6. **Separate schema and data.** Do not mix schema changes and `RunPython` in one migration on PostgreSQL; you can hit "pending trigger events" errors. Use two migrations.
7. **Indexes on big PostgreSQL tables.** Use `AddIndexConcurrently` from `django.contrib.postgres.operations` and set `atomic = False` on that migration.
8. **Defaults.** Django applies a field `default` in Python and drops it from the database after adding the column. If the database itself must hold a default, use `db_default`.
9. **Reversibility.** State in the review whether `migrate <app> <previous>` works and whether data would be lost.

## Pitfalls

- Never edit or delete a migration that has been applied anywhere shared. Add a new one.
- Two branches that each add a migration create a conflict: resolve it with `makemigrations --merge` and review the result.
- Squash only when every environment is past the squashed range.
- `migrate --fake` records a migration without running it: use it only when you know the schema already matches.
- Do not run `migrate` from several instances at once; run it as a single release step.
- Set `AUTH_USER_MODEL` to a custom user model before the first migration of a project.

## Sources

- Django, Migrations: https://docs.djangoproject.com/en/stable/topics/migrations/
- Django, Migrations that add unique fields and data migrations (writing migrations): https://docs.djangoproject.com/en/stable/howto/writing-migrations/
- Django, Migration operations: https://docs.djangoproject.com/en/stable/ref/migration-operations/
- Django, PostgreSQL specific operations: https://docs.djangoproject.com/en/stable/ref/contrib/postgres/operations/
- Django, Field options (`db_default`): https://docs.djangoproject.com/en/stable/ref/models/fields/
- Django, django-admin commands: https://docs.djangoproject.com/en/stable/ref/django-admin/
