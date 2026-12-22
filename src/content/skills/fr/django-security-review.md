---
title: "Revue de sécurité Django"
description: "Passer en revue un projet ou un diff Django : réglages, CSRF, XSS, injection SQL, permissions, envois de fichiers. À utiliser pour auditer ou durcir du code Django avant une mise en production."
date: 2026-12-19
tags: ["django", "sécurité", "revue"]
language: fr
translationKey: django-security-review
category: deploiement-securite
kind: skill
license: "CC BY 4.0 (texte), MIT (code)"
draft: false
---

Examiner le code Django au regard des protections documentées par le framework, puis rapporter des constats concrets. Chaque constat donne le fichier et la ligne, le risque en une phrase et le correctif le plus petit. Ne jamais signaler un risque que l'on ne peut pas montrer dans le code.

## Quand l'utiliser

- On demande une revue de sécurité, un audit, un durcissement, ou « est-ce prêt à être déployé ? ».
- Un diff touche aux réglages, à l'authentification, aux permissions, aux formulaires, aux gabarits, au SQL brut, aux envois de fichiers ou aux redirections.

## Instructions

1. **Lancer d'abord la vérification du framework.** Avec le module de réglages de production, exécuter `python manage.py check --deploy` et lister chaque avertissement. C'est un plancher, pas un verdict.
2. **Réglages.** Vérifier : `DEBUG = False` en production ; `SECRET_KEY` lue dans l'environnement et non versionnée ; `ALLOWED_HOSTS` contient de vrais noms d'hôte (pas de `"*"`) ; `SECURE_SSL_REDIRECT`, `SESSION_COOKIE_SECURE` et `CSRF_COOKIE_SECURE` activés derrière HTTPS ; `SECURE_HSTS_SECONDS` défini (voir les pièges) ; `SECURE_PROXY_SSL_HEADER` défini seulement si le proxy écrase cet en-tête.
3. **CSRF.** `CsrfViewMiddleware` est actif. Chercher `csrf_exempt` et exiger une raison écrite pour chaque cas (par exemple un webhook qui vérifie une signature). Chaque formulaire POST contient `{% csrf_token %}`. Les requêtes entre origines demandent `CSRF_TRUSTED_ORIGINS` avec le schéma (`https://...`).
4. **XSS.** Les gabarits échappent par défaut. Chercher `|safe`, `mark_safe`, `{% autoescape off %}` et `format_html` appelé avec une chaîne déjà construite. Passer les données au JavaScript avec `json_script`, jamais par interpolation de texte.
5. **Injection SQL.** L'ORM paramètre les requêtes. Chercher `.raw(`, `.extra(`, `RawSQL` et `cursor.execute(` ; chacun doit utiliser l'argument `params`, jamais une f-string ni un formatage `%` de données utilisateur.
6. **Authentification et autorisation.** Chaque vue a `login_required`, `permission_required` ou une classe de permission DRF. Vérifier l'accès au niveau de l'objet : un utilisateur ne doit pas lire ni modifier l'objet d'un autre en changeant un identifiant dans l'URL, donc les querysets sont filtrés par l'utilisateur courant. Vérifier que `AUTH_PASSWORD_VALIDATORS` est configuré.
7. **Redirections.** Toute redirection vers une valeur `next` fournie par l'utilisateur est validée avec `url_has_allowed_host_and_scheme`.
8. **Envois de fichiers.** Contrôler le type et la taille côté serveur, ne jamais faire confiance au nom de fichier du client, stocker les médias hors des chemins du code, et ne pas servir du HTML téléversé depuis le domaine principal.
9. **Clickjacking et en-têtes.** `XFrameOptionsMiddleware` et `SecurityMiddleware` sont présents, sauf raison écrite.
10. **Erreurs et journaux.** Aucun secret, mot de passe ou jeton dans les journaux ou les pages d'erreur.

## Format du rapport

Une liste ou un tableau classé Élevé, Moyen, Faible. Pour chaque ligne : emplacement, risque, correctif. Terminer par ce qui n'a pas été vérifié (par exemple l'infrastructure et les dépendances).

## Pièges

- `check --deploy` lancé avec les réglages de développement donne des résultats trompeurs : toujours viser le module de production.
- `check --deploy` ne voit pas les failles de logique, comme l'absence de contrôle de permission sur l'objet. Lire les vues.
- Les navigateurs mémorisent HSTS. Commencer par un petit `SECURE_HSTS_SECONDS`, l'augmenter par paliers, et n'ajouter `SECURE_HSTS_INCLUDE_SUBDOMAINS` ou le preload que si tous les sous-domaines servent du HTTPS.
- `SECURE_PROXY_SSL_HEADER` défini alors que le proxy ne retire pas cet en-tête permet à un client de faire passer une requête pour sécurisée.
- Les vues DRF sont exemptées de CSRF par conception ; l'authentification `SessionAuthentication` de DRF l'impose elle-même. Ne pas signaler cela comme un bug sans regarder les classes d'authentification.
- Une revue sans constat n'est pas une garantie. Le dire.

## Sources

- Django, Security in Django : https://docs.djangoproject.com/en/stable/topics/security/
- Django, Deployment checklist : https://docs.djangoproject.com/en/stable/howto/deployment/checklist/
- Django, Settings reference : https://docs.djangoproject.com/en/stable/ref/settings/
- Django, Cross Site Request Forgery protection : https://docs.djangoproject.com/en/stable/ref/csrf/
- Django, System check framework : https://docs.djangoproject.com/en/stable/ref/checks/
- OWASP Top 10 : https://owasp.org/Top10/
