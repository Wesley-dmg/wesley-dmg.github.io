---
title: "Gestion des secrets pour Python et Django"
description: "Garder clés d'API, mots de passe et SECRET_KEY de Django hors du code et des journaux : variables d'environnement, .env.example, rotation, réaction à une fuite. À utiliser pour manipuler des identifiants dans un projet Python."
date: 2026-12-19
tags: ["python", "django", "secrets", "sécurité"]
language: fr
translationKey: python-secrets-management
category: deploiement-securite
kind: skill
license: "CC BY 4.0 (texte), MIT (code)"
draft: false
---

Un secret qui atteint un dépôt, un journal ou un navigateur doit être considéré comme fuité. Garder les secrets dans l'environnement, faire échouer bruyamment le démarrage quand l'un manque, et savoir faire une rotation.

## Quand l'utiliser

- Ajout d'une clé d'API, d'un mot de passe de base ou d'un jeton à un projet.
- Relecture d'un dépôt avant son partage ou sa publication.
- Un secret a peut-être fuité.

## Instructions

1. **Lire depuis l'environnement.** Utiliser `os.environ["NOM"]` pour les secrets obligatoires afin que le démarrage échoue s'il en manque un ; réserver `os.environ.get("NOM", défaut)` aux options qui ne sont pas des secrets.
2. **Ne jamais versionner de vraies valeurs.** Ajouter `.env` (et `.env.*`) au `.gitignore`. Versionner un `.env.example` qui liste chaque variable avec une valeur vide ou manifestement fausse.
3. **`SECRET_KEY` de Django.** La charger depuis l'environnement. En générer une avec `django.core.management.utils.get_random_secret_key()` ; pour les jetons du code, utiliser le module standard `secrets`, pas `random`.
4. **Faire une rotation sans déconnecter tout le monde.** Mettre l'ancienne clé dans `SECRET_KEY_FALLBACKS` pendant que sessions et données signées passent à la nouvelle, puis la retirer.
5. **Garder les secrets hors des journaux et des pages d'erreur.** Marquer les fonctions avec `@sensitive_variables` et les vues avec `@sensitive_post_parameters` ; garder `DEBUG = False` en production. Ne jamais journaliser les en-têtes de requête en bloc.
6. **Séparer les environnements.** Des clés différentes pour le développement, la préproduction et la production, chacune avec le minimum de droits.
7. **Le navigateur ne reçoit jamais de secret.** Tout ce qui est intégré au code front-end ou exposé au client (par exemple des variables à préfixe public) est public.
8. **Intégration continue et déploiement.** Utiliser le coffre de secrets de la plateforme ; ne jamais afficher un secret dans les journaux de construction.
9. **Analyser avant de valider.** Lancer un outil de détection de secrets (comme gitleaks ou équivalent) dans un hook de pré-commit ou en intégration continue.
10. **Si un secret fuit :** le révoquer et le remplacer d'abord, puis examiner son usage, puis nettoyer l'historique si nécessaire. Le retirer de l'historique git ne le rend pas sûr de nouveau.

## Pièges

- Des valeurs par défaut comme `os.environ.get("SECRET_KEY", "dev-key")` livrent silencieusement une clé connue en production.
- Un `.env.example` copié avec de vraies valeurs « juste pour l'instant ».
- Afficher l'objet des réglages ou l'environnement pour déboguer.
- Des secrets dans les URL ou les paramètres de requête finissent dans les journaux et les en-têtes referrer.
- Encoder n'est pas chiffrer : le base64 n'est pas une protection.

## Sources

- The Twelve-Factor App, Config : https://12factor.net/config
- OWASP, Secrets Management Cheat Sheet : https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- Django, Settings (`SECRET_KEY`, `SECRET_KEY_FALLBACKS`) : https://docs.djangoproject.com/en/stable/ref/settings/
- Django, Error reporting (`sensitive_variables`, `sensitive_post_parameters`) : https://docs.djangoproject.com/en/stable/howto/error-reporting/
- Django, Security in Django : https://docs.djangoproject.com/en/stable/topics/security/
- Python, module `secrets` : https://docs.python.org/3/library/secrets.html
- Python, `os.environ` : https://docs.python.org/3/library/os.html
