# Django in production: a security checklist

**Author:** Wesley Domingo
**License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You may share and adapt this text, including commercially, if you credit the author and indicate changes. Code snippets: MIT.
**Version:** 1.0 (draft, December 2026)

This short guide turns the Django documentation into a checklist you can run before each release. It is written from the official documentation, not copied from it; every chapter ends with the pages to read for the full detail. It is a starting point, not a security audit: a clean checklist does not prove an application is secure.

## 1. Start with the framework's own check

Run it against the **production** settings module:

```
python manage.py check --deploy
```

Read every warning. Fix it or write down why it does not apply. Development settings give misleading results.

Sources: Django, Deployment checklist; System check framework.

## 2. Settings that must be right

- `DEBUG = False`. With `DEBUG = True`, error pages show settings and code.
- `SECRET_KEY` comes from the environment and is never committed. It signs sessions and tokens.
- `ALLOWED_HOSTS` lists real host names, never `"*"`.
- Database and service credentials come from the environment too.

Keep one settings module that reads the environment, and fail at startup when a required value is missing.

Sources: Django, Settings reference; The Twelve-Factor App, Config.

## 3. HTTPS and cookies

- Terminate HTTPS at the server or proxy and redirect HTTP: `SECURE_SSL_REDIRECT = True`.
- `SESSION_COOKIE_SECURE = True` and `CSRF_COOKIE_SECURE = True` so cookies travel only over HTTPS.
- `SECURE_HSTS_SECONDS`: browsers remember it. Start small (for example a few minutes), raise in steps, and add subdomains or preload only if every subdomain serves HTTPS.
- Behind a proxy, set `SECURE_PROXY_SSL_HEADER` only if the proxy overwrites that header on every request. Otherwise a client can claim a request is secure.

Sources: Django, Security in Django; Settings reference.

## 4. The attacks Django helps with, and how to keep that help

**CSRF.** Keep `CsrfViewMiddleware`. Put `{% csrf_token %}` in every POST form. Treat each `csrf_exempt` as a decision that needs a written reason, such as a webhook that verifies a signature.

**XSS.** Templates escape by default. Audit every `|safe`, `mark_safe`, `{% autoescape off %}`. Pass data to JavaScript with `json_script`.

**SQL injection.** The ORM parameterises queries. When you must write raw SQL, pass values through `params`, never through string formatting.

**Clickjacking.** Keep `XFrameOptionsMiddleware`.

**Open redirects.** Validate a user-supplied `next` with `url_has_allowed_host_and_scheme`.

Sources: Django, Security in Django; CSRF; Clickjacking protection.

## 5. Authentication and permissions

- Every view needs an explicit access rule: `login_required`, `permission_required`, or a permission class in Django REST framework.
- Check **objects**, not only views. If a user can change `/orders/42/` into `/orders/43/` and see someone else's order, the view is broken. Filter querysets by the current user.
- Configure `AUTH_PASSWORD_VALIDATORS`. Use Django's password hashing; never store passwords yourself.
- In Django REST framework, `has_object_permission` is only called by `get_object()`; it does not protect list or create endpoints.

Sources: Django, Password management; Django REST framework, Permissions.

## 6. Secrets

- Never commit `.env` files. Commit a `.env.example` with empty values.
- Use different secrets for development, staging and production.
- Rotate `SECRET_KEY` with `SECRET_KEY_FALLBACKS` so users stay logged in.
- If a secret leaks, revoke and replace it first. Deleting it from git history does not make it safe again.
- Keep secrets out of logs: use `sensitive_variables` and `sensitive_post_parameters`.

Sources: Django, Error reporting; OWASP, Secrets Management Cheat Sheet.

## 7. File uploads

- Validate type and size on the server. Never trust the file name sent by the browser.
- Do not serve uploaded files from the same origin as your application if they could contain HTML or scripts.
- Keep uploads out of directories where code can run.

Source: Django, Security in Django (user-uploaded content).

## 8. Dependencies and updates

- Pin versions and review updates. Read Django's release notes for security fixes and apply them promptly; supported versions receive security patches.
- Remove unused packages: each one is attack surface.

Source: Django, Security policies.

## 9. Logging and monitoring

- Log authentication failures and permission denials, without secrets.
- Send errors somewhere a person will see them (`ADMINS`, an error tracker).
- Keep backups, and test a restore.

Sources: Django, Logging; Deployment checklist.

## 10. The release checklist

- [ ] `check --deploy` clean on production settings
- [ ] `DEBUG = False`, `ALLOWED_HOSTS` set, `SECRET_KEY` from the environment
- [ ] HTTPS redirect, secure cookies, HSTS chosen deliberately
- [ ] No unexplained `csrf_exempt`, `|safe`, `mark_safe`, raw SQL
- [ ] Every view and object has an access rule, and it is tested
- [ ] No secret in the repository or logs
- [ ] Uploads validated, served safely
- [ ] Dependencies current, security fixes applied
- [ ] Errors are monitored, backups restore

## Sources

- Django, Deployment checklist: https://docs.djangoproject.com/en/stable/howto/deployment/checklist/
- Django, Security in Django: https://docs.djangoproject.com/en/stable/topics/security/
- Django, Settings reference: https://docs.djangoproject.com/en/stable/ref/settings/
- Django, CSRF: https://docs.djangoproject.com/en/stable/ref/csrf/
- Django, Clickjacking protection: https://docs.djangoproject.com/en/stable/ref/clickjacking/
- Django, Password management: https://docs.djangoproject.com/en/stable/topics/auth/passwords/
- Django, Error reporting: https://docs.djangoproject.com/en/stable/howto/error-reporting/
- Django, Logging: https://docs.djangoproject.com/en/stable/topics/logging/
- Django, Security policies: https://docs.djangoproject.com/en/stable/internals/security/
- Django REST framework, Permissions: https://www.django-rest-framework.org/api-guide/permissions/
- The Twelve-Factor App, Config: https://12factor.net/config
- OWASP, Secrets Management Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- OWASP Top 10: https://owasp.org/Top10/

## License

"Django in production: a security checklist" by Wesley Domingo is licensed under CC BY 4.0: https://creativecommons.org/licenses/by/4.0/
