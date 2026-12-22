---
title: "Secrets management for Python and Django"
description: "Keep API keys, passwords and Django's SECRET_KEY out of code and logs: environment variables, .env.example, rotation, leak response. Use when handling credentials in a Python project."
date: 2026-12-19
tags: ["python", "django", "secrets", "security"]
language: en
translationKey: python-secrets-management
category: deploiement-securite
kind: skill
license: "CC BY 4.0 (text), MIT (code)"
draft: false
---

A secret that reaches a repository, a log or a browser must be treated as leaked. Keep secrets in the environment, make a missing one fail loudly, and know how to rotate.

## When to use

- Adding an API key, database password or token to a project.
- Reviewing a repository before it is shared or published.
- A secret may have leaked.

## Instructions

1. **Read from the environment.** Use `os.environ["NAME"]` for required secrets so startup fails if one is missing; use `os.environ.get("NAME", default)` only for non-secret options.
2. **Never commit real values.** Add `.env` (and `.env.*`) to `.gitignore`. Commit a `.env.example` listing every variable with empty or obviously fake values.
3. **Django `SECRET_KEY`.** Load it from the environment. Generate one with `django.core.management.utils.get_random_secret_key()`; for tokens in your own code use the standard `secrets` module, not `random`.
4. **Rotate without logging everyone out.** Put the old key in `SECRET_KEY_FALLBACKS` while sessions and signed data move to the new key, then remove it.
5. **Keep secrets out of logs and error pages.** Mark functions with `@sensitive_variables` and views with `@sensitive_post_parameters`; keep `DEBUG = False` in production. Never log request headers wholesale.
6. **Separate environments.** Different keys for development, staging and production, each with the least privilege it needs.
7. **Browsers never get secrets.** Anything bundled into front-end code or exposed to the client (for example variables with a public prefix) is public.
8. **CI and deploy.** Use the platform's secret store; never echo secrets in build logs.
9. **Scan before commit.** Run a secret scanner (such as gitleaks or similar) in a pre-commit hook or CI.
10. **If a secret leaks:** revoke and replace it first, then investigate usage, then clean history if needed. Removing it from git history does not make it safe again.

## Pitfalls

- Defaults like `os.environ.get("SECRET_KEY", "dev-key")` silently ship a known key to production.
- `.env.example` copied with real values "just for now".
- Printing the settings object or environment for debugging.
- Secrets in URLs or query strings end up in logs and referrers.
- Encoding is not encryption: base64 is not protection.

## Sources

- The Twelve-Factor App, Config: https://12factor.net/config
- OWASP, Secrets Management Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- Django, Settings (`SECRET_KEY`, `SECRET_KEY_FALLBACKS`): https://docs.djangoproject.com/en/stable/ref/settings/
- Django, Error reporting (`sensitive_variables`, `sensitive_post_parameters`): https://docs.djangoproject.com/en/stable/howto/error-reporting/
- Django, Security in Django: https://docs.djangoproject.com/en/stable/topics/security/
- Python, `secrets` module: https://docs.python.org/3/library/secrets.html
- Python, `os.environ`: https://docs.python.org/3/library/os.html
