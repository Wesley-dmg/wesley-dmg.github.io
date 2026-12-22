---
title: "Django security review"
description: "Review a Django project or diff for security flaws: settings, CSRF, XSS, SQL injection, permissions, uploads. Use when asked to audit, harden or review Django code before a release."
date: 2026-12-19
tags: ["django", "security", "review"]
language: en
translationKey: django-security-review
category: deploiement-securite
kind: skill
license: "CC BY 4.0 (text), MIT (code)"
draft: false
---

Review Django code against the protections the framework documents, then report concrete findings. Every finding needs a file and line, the risk in one sentence, and the smallest fix. Do not report a risk you cannot point to in the code.

## When to use

- The user asks for a security review, an audit, a hardening pass, or "is this safe to deploy?".
- A diff touches settings, authentication, permissions, forms, templates, raw SQL, file uploads or redirects.

## Instructions

1. **Run the framework check first.** With the production settings module, run `python manage.py check --deploy` and list every warning. Treat it as a floor, not a verdict.
2. **Settings.** Confirm: `DEBUG = False` in production; `SECRET_KEY` read from the environment and not committed; `ALLOWED_HOSTS` lists real hostnames (no `"*"`); `SECURE_SSL_REDIRECT`, `SESSION_COOKIE_SECURE` and `CSRF_COOKIE_SECURE` are on behind HTTPS; `SECURE_HSTS_SECONDS` is set (see pitfalls); `SECURE_PROXY_SSL_HEADER` is set only if the proxy overwrites that header.
3. **CSRF.** `CsrfViewMiddleware` is enabled. Search for `csrf_exempt` and require a written reason for each (for example a webhook that verifies a signature). Every POST form has `{% csrf_token %}`. Cross-origin requests need `CSRF_TRUSTED_ORIGINS` with the scheme (`https://...`).
4. **XSS.** Templates auto-escape. Search for `|safe`, `mark_safe`, `{% autoescape off %}` and `format_html` called with an already-built string. Pass data to JavaScript with `json_script`, never by string interpolation.
5. **SQL injection.** The ORM parameterises queries. Search for `.raw(`, `.extra(`, `RawSQL` and `cursor.execute(`; each must use the `params` argument, never an f-string or `%` formatting of user input.
6. **Authentication and authorisation.** Every view has `login_required`, `permission_required` or a DRF permission class. Check object-level access: a user must not read or edit another user's object by changing an id in the URL, so querysets are filtered by the current user. Confirm `AUTH_PASSWORD_VALIDATORS` is configured.
7. **Redirects.** Any redirect to a user-supplied `next` value is validated with `url_has_allowed_host_and_scheme`.
8. **Uploads.** Check type and size server-side, never trust the client filename, store media outside code paths, and do not serve uploaded HTML from the main domain.
9. **Clickjacking and headers.** `XFrameOptionsMiddleware` and `SecurityMiddleware` are present unless a reason is written down.
10. **Errors and logs.** No secrets, passwords or tokens in logs or error pages.

## Output format

A table or list ordered High, Medium, Low. For each: location, risk, fix. End with what you did not check (for example, infrastructure and dependencies).

## Pitfalls

- `check --deploy` run against development settings gives misleading results: always point it at the production module.
- `check --deploy` cannot see logic flaws such as missing object-level permission checks. Read the views.
- HSTS is remembered by browsers. Start with a small `SECURE_HSTS_SECONDS`, raise it step by step, and add `SECURE_HSTS_INCLUDE_SUBDOMAINS` or preload only when every subdomain serves HTTPS.
- `SECURE_PROXY_SSL_HEADER` set while the proxy does not strip that header lets a client pretend a request is secure.
- DRF views are CSRF-exempt by design; DRF's `SessionAuthentication` enforces CSRF itself. Do not report that as a bug without checking the authentication classes.
- A clean review is not a guarantee. Say so.

## Sources

- Django, Security in Django: https://docs.djangoproject.com/en/stable/topics/security/
- Django, Deployment checklist: https://docs.djangoproject.com/en/stable/howto/deployment/checklist/
- Django, Settings reference: https://docs.djangoproject.com/en/stable/ref/settings/
- Django, Cross Site Request Forgery protection: https://docs.djangoproject.com/en/stable/ref/csrf/
- Django, System check framework: https://docs.djangoproject.com/en/stable/ref/checks/
- OWASP Top 10: https://owasp.org/Top10/
