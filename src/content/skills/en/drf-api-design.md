---
title: "REST APIs with Django REST framework"
description: "Design and review a Django REST framework API: serializers, viewsets, permissions, pagination, throttling, tests. Use when building or auditing DRF endpoints."
date: 2026-12-19
tags: ["django", "drf", "api"]
language: en
translationKey: drf-api-design
category: api-backend
kind: skill
license: "CC BY 4.0 (text), MIT (code)"
draft: false
---

Build endpoints that expose only what they should, to whoever should see it, with bounded cost. Set safe defaults once in `REST_FRAMEWORK` settings, then override deliberately.

## When to use

- Creating or reviewing serializers, viewsets, routers or API settings with Django REST framework (DRF).

## Instructions

1. **Safe global defaults.** In `REST_FRAMEWORK`, set `DEFAULT_PERMISSION_CLASSES` (for example `IsAuthenticated`), `DEFAULT_AUTHENTICATION_CLASSES`, `DEFAULT_PAGINATION_CLASS` with `PAGE_SIZE`, and `DEFAULT_THROTTLE_CLASSES` with `DEFAULT_THROTTLE_RATES`. DRF's own defaults allow any request and do not paginate.
2. **Serializers list their fields.** Write `fields = [...]` explicitly. Avoid `fields = "__all__"`: a new model field becomes public by accident. Mark server-controlled fields `read_only` (`read_only_fields`).
3. **Validate at the boundary.** Use `validate_<field>()` and `validate()` for rules. Keep input and output serializers separate when their shapes differ.
4. **Scope the queryset.** In `get_queryset()`, filter by the current user or tenant, and add `select_related` / `prefetch_related` for what the serializer reads.
5. **Permissions.** Combine permission classes (`IsAuthenticated`, a custom `BasePermission`). For per-object rules, implement `has_object_permission`.
6. **Choose the lightest view.** `ModelViewSet` for full CRUD, `ReadOnlyModelViewSet` when writes are not allowed, `GenericAPIView` mixins for a subset, `APIView` for non-CRUD actions. Restrict methods with `http_method_names` when needed.
7. **Filtering and ordering** through DRF filter backends, with an allow-list of fields.
8. **Errors.** Return consistent error bodies; customise `EXCEPTION_HANDLER` once rather than catching in views.
9. **Versioning.** Decide on a versioning scheme before the first public client exists.
10. **Test with `APIClient`.** Use `force_authenticate`. Cover: anonymous request, other user's object (expect 404 or 403), invalid payload, pagination, and query count.

## Pitfalls

- `has_object_permission` runs only through `get_object()`. It does not protect list endpoints or creation: filter the queryset and use `has_permission` there.
- Nested serializers trigger N+1 queries unless the queryset prefetches the relation.
- Throttle counters use the Django cache. A per-process cache (`LocMemCache`) gives each worker its own counters: use a shared cache in production.
- `SessionAuthentication` enforces CSRF for authenticated unsafe requests; token or JWT clients do not need it, but browser sessions do.
- Do not expose primary keys of internal tables if guessing them is a risk; check ownership regardless.
- Unbounded `PAGE_SIZE` or client-controlled `page_size` can be used to pull the whole table.

## Sources

- DRF, Serializers: https://www.django-rest-framework.org/api-guide/serializers/
- DRF, Viewsets: https://www.django-rest-framework.org/api-guide/viewsets/
- DRF, Generic views: https://www.django-rest-framework.org/api-guide/generic-views/
- DRF, Permissions: https://www.django-rest-framework.org/api-guide/permissions/
- DRF, Authentication: https://www.django-rest-framework.org/api-guide/authentication/
- DRF, Pagination: https://www.django-rest-framework.org/api-guide/pagination/
- DRF, Throttling: https://www.django-rest-framework.org/api-guide/throttling/
- DRF, Filtering: https://www.django-rest-framework.org/api-guide/filtering/
- DRF, Exceptions: https://www.django-rest-framework.org/api-guide/exceptions/
- DRF, Versioning: https://www.django-rest-framework.org/api-guide/versioning/
- DRF, Settings: https://www.django-rest-framework.org/api-guide/settings/
- DRF, Testing: https://www.django-rest-framework.org/api-guide/testing/
