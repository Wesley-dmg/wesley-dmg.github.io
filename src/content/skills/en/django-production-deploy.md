---
title: "Deploy Django to production"
description: "Prepare and verify a Django deployment: production settings, application server, static files, database, logging, release steps. Use when shipping a Django project or reviewing its deploy setup."
date: 2026-12-19
tags: ["django", "deployment", "devops"]
language: en
translationKey: django-production-deploy
category: deploiement-securite
kind: skill
license: "CC BY 4.0 (text), MIT (code)"
draft: false
---

Walk a Django project through a repeatable release: configuration from the environment, a real application server, static files served properly, one controlled migration step, and logs you can read.

## When to use

- First deployment of a Django project, or a review of an existing deploy setup.
- A release behaves differently in production than in development.

## Instructions

1. **Configuration from the environment.** One settings module reads `DEBUG`, `SECRET_KEY`, `ALLOWED_HOSTS`, database and service credentials from environment variables. No secret in the repository.
2. **Run the checks.** `python manage.py check --deploy` against the production settings must be clean or each warning explained.
3. **Application server.** Do not use `runserver`. Run the project with a WSGI server (for example Gunicorn) or an ASGI server, behind a reverse proxy that terminates HTTPS. Set the number of workers from the machine's resources and measure.
4. **Static files.** Set `STATIC_ROOT`, run `python manage.py collectstatic` at build time, and serve the result from the web server, a CDN or a static-files middleware. Configure `STORAGES` if using a different backend.
5. **Database.** Use a production database server, not SQLite. Consider persistent connections with `CONN_MAX_AGE` and `CONN_HEALTH_CHECKS`; confirm the database connection limit covers workers times processes.
6. **Migrations.** Run `python manage.py migrate` once per release, as a separate step before the new code takes traffic. Never from every instance at startup. See the safe-migrations skill.
7. **Logging.** Define `LOGGING` to write to standard output or a collector; keep a level that is useful and quiet. Configure `ADMINS` or an error tracker so exceptions are noticed.
8. **Caching and sessions.** Use a shared cache (not per-process memory) if more than one worker or server runs.
9. **Health and rollback.** Expose a cheap health endpoint. Keep the previous release available and know how to roll back, including what happens to migrations.
10. **Backups.** Verify that a database backup exists and that a restore has been tested.

## Pitfalls

- With `DEBUG = False`, Django does not serve static files: a styled site in development with no CSS in production is this.
- Empty or missing `ALLOWED_HOSTS` with `DEBUG = False` returns 400 for every request.
- Behind a proxy, a missing `SECURE_PROXY_SSL_HEADER` causes redirect loops with `SECURE_SSL_REDIRECT`.
- Running `migrate` from several containers at the same time can race.
- Local-memory cache and rate limits give each worker different state.
- Time zone and `USE_TZ`: store UTC, convert for display.

## Sources

- Django, Deployment checklist: https://docs.djangoproject.com/en/stable/howto/deployment/checklist/
- Django, How to deploy Django: https://docs.djangoproject.com/en/stable/howto/deployment/
- Django, How to use Django with Gunicorn: https://docs.djangoproject.com/en/stable/howto/deployment/wsgi/gunicorn/
- Django, How to deploy with ASGI: https://docs.djangoproject.com/en/stable/howto/deployment/asgi/
- Django, Deploying static files: https://docs.djangoproject.com/en/stable/howto/static-files/deployment/
- Django, Databases (persistent connections): https://docs.djangoproject.com/en/stable/ref/databases/
- Django, Logging: https://docs.djangoproject.com/en/stable/topics/logging/
- The Twelve-Factor App, Config: https://12factor.net/config
