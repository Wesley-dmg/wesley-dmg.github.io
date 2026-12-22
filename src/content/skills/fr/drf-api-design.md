---
title: "API REST avec Django REST framework"
description: "Concevoir et relire une API Django REST framework : sérialiseurs, viewsets, permissions, pagination, limitation de débit, tests. À utiliser pour construire ou auditer des points d'accès DRF."
date: 2026-12-19
tags: ["django", "drf", "api"]
language: fr
translationKey: drf-api-design
category: api-backend
kind: skill
license: "CC BY 4.0 (texte), MIT (code)"
draft: false
---

Construire des points d'accès qui n'exposent que ce qu'ils doivent, à qui doit le voir, avec un coût borné. Définir une fois des valeurs par défaut sûres dans `REST_FRAMEWORK`, puis les surcharger volontairement.

## Quand l'utiliser

- Création ou relecture de sérialiseurs, viewsets, routeurs ou réglages d'API avec Django REST framework (DRF).

## Instructions

1. **Valeurs par défaut globales sûres.** Dans `REST_FRAMEWORK`, définir `DEFAULT_PERMISSION_CLASSES` (par exemple `IsAuthenticated`), `DEFAULT_AUTHENTICATION_CLASSES`, `DEFAULT_PAGINATION_CLASS` avec `PAGE_SIZE`, et `DEFAULT_THROTTLE_CLASSES` avec `DEFAULT_THROTTLE_RATES`. Les valeurs par défaut de DRF autorisent toute requête et ne paginent pas.
2. **Les sérialiseurs listent leurs champs.** Écrire `fields = [...]` explicitement. Éviter `fields = "__all__"` : un nouveau champ du modèle devient public par accident. Marquer en lecture seule les champs gérés par le serveur (`read_only_fields`).
3. **Valider à la frontière.** Utiliser `validate_<champ>()` et `validate()` pour les règles. Séparer sérialiseurs d'entrée et de sortie quand leurs formes diffèrent.
4. **Restreindre le queryset.** Dans `get_queryset()`, filtrer par l'utilisateur courant ou le locataire, et ajouter `select_related` / `prefetch_related` pour ce que le sérialiseur lit.
5. **Permissions.** Combiner les classes de permission (`IsAuthenticated`, une `BasePermission` personnalisée). Pour les règles par objet, implémenter `has_object_permission`.
6. **Choisir la vue la plus légère.** `ModelViewSet` pour le CRUD complet, `ReadOnlyModelViewSet` quand l'écriture est interdite, les mixins de `GenericAPIView` pour un sous-ensemble, `APIView` pour les actions hors CRUD. Restreindre les méthodes avec `http_method_names` si besoin.
7. **Filtrage et tri** via les moteurs de filtre de DRF, avec une liste blanche de champs.
8. **Erreurs.** Renvoyer des corps d'erreur cohérents ; personnaliser `EXCEPTION_HANDLER` une fois plutôt que d'intercepter dans les vues.
9. **Versions.** Choisir un schéma de versionnement avant l'arrivée du premier client public.
10. **Tester avec `APIClient`.** Utiliser `force_authenticate`. Couvrir : requête anonyme, objet d'un autre utilisateur (attendre 404 ou 403), charge invalide, pagination et nombre de requêtes.

## Pièges

- `has_object_permission` ne s'exécute que via `get_object()`. Il ne protège ni les listes ni la création : filtrer le queryset et utiliser `has_permission` pour ces cas.
- Les sérialiseurs imbriqués déclenchent des N+1 si le queryset ne précharge pas la relation.
- Les compteurs de limitation utilisent le cache Django. Un cache par processus (`LocMemCache`) donne à chaque worker ses propres compteurs : utiliser un cache partagé en production.
- `SessionAuthentication` impose le CSRF pour les requêtes non sûres authentifiées ; les clients à jeton ou JWT n'en ont pas besoin, les sessions de navigateur si.
- Ne pas exposer les clés primaires de tables internes si les deviner est un risque ; vérifier la propriété dans tous les cas.
- Un `PAGE_SIZE` non borné, ou un `page_size` contrôlé par le client, permet de tirer toute la table.

## Sources

- DRF, Serializers : https://www.django-rest-framework.org/api-guide/serializers/
- DRF, Viewsets : https://www.django-rest-framework.org/api-guide/viewsets/
- DRF, Generic views : https://www.django-rest-framework.org/api-guide/generic-views/
- DRF, Permissions : https://www.django-rest-framework.org/api-guide/permissions/
- DRF, Authentication : https://www.django-rest-framework.org/api-guide/authentication/
- DRF, Pagination : https://www.django-rest-framework.org/api-guide/pagination/
- DRF, Throttling : https://www.django-rest-framework.org/api-guide/throttling/
- DRF, Filtering : https://www.django-rest-framework.org/api-guide/filtering/
- DRF, Exceptions : https://www.django-rest-framework.org/api-guide/exceptions/
- DRF, Versioning : https://www.django-rest-framework.org/api-guide/versioning/
- DRF, Settings : https://www.django-rest-framework.org/api-guide/settings/
- DRF, Testing : https://www.django-rest-framework.org/api-guide/testing/
