---
title: "Déployer Django en production"
description: "Préparer et vérifier un déploiement Django : réglages de production, serveur d'application, fichiers statiques, base de données, journaux, étapes de mise en production. À utiliser pour livrer un projet Django ou relire son déploiement."
date: 2026-12-19
tags: ["django", "déploiement", "devops"]
language: fr
translationKey: django-production-deploy
category: deploiement-securite
kind: skill
license: "CC BY 4.0 (texte), MIT (code)"
draft: false
---

Faire passer un projet Django par une mise en production reproductible : configuration par l'environnement, vrai serveur d'application, fichiers statiques servis correctement, une étape de migration maîtrisée et des journaux lisibles.

## Quand l'utiliser

- Premier déploiement d'un projet Django, ou relecture d'un déploiement existant.
- Une version se comporte différemment en production qu'en développement.

## Instructions

1. **Configuration par l'environnement.** Un module de réglages lit `DEBUG`, `SECRET_KEY`, `ALLOWED_HOSTS`, les accès à la base et aux services dans des variables d'environnement. Aucun secret dans le dépôt.
2. **Lancer les vérifications.** `python manage.py check --deploy` avec les réglages de production doit être propre, ou chaque avertissement expliqué.
3. **Serveur d'application.** Ne pas utiliser `runserver`. Exécuter le projet avec un serveur WSGI (par exemple Gunicorn) ou ASGI, derrière un proxy inverse qui termine le HTTPS. Régler le nombre de workers selon les ressources de la machine, puis mesurer.
4. **Fichiers statiques.** Définir `STATIC_ROOT`, lancer `python manage.py collectstatic` à la construction, et servir le résultat par le serveur web, un CDN ou un middleware de fichiers statiques. Configurer `STORAGES` si un autre moteur est utilisé.
5. **Base de données.** Utiliser un serveur de base de production, pas SQLite. Envisager les connexions persistantes avec `CONN_MAX_AGE` et `CONN_HEALTH_CHECKS` ; vérifier que la limite de connexions de la base couvre workers fois processus.
6. **Migrations.** Lancer `python manage.py migrate` une fois par version, comme étape séparée avant que le nouveau code reçoive du trafic. Jamais depuis chaque instance au démarrage. Voir le skill des migrations sûres.
7. **Journaux.** Définir `LOGGING` pour écrire sur la sortie standard ou un collecteur ; garder un niveau utile et silencieux. Configurer `ADMINS` ou un outil de suivi d'erreurs pour que les exceptions soient remarquées.
8. **Cache et sessions.** Utiliser un cache partagé (pas la mémoire du processus) dès que plus d'un worker ou serveur tourne.
9. **Santé et retour arrière.** Exposer un point de santé léger. Garder la version précédente disponible et savoir revenir en arrière, y compris pour les migrations.
10. **Sauvegardes.** Vérifier qu'une sauvegarde de la base existe et qu'une restauration a été testée.

## Pièges

- Avec `DEBUG = False`, Django ne sert pas les fichiers statiques : un site avec style en développement et sans CSS en production, c'est cela.
- `ALLOWED_HOSTS` vide ou absent avec `DEBUG = False` renvoie 400 à chaque requête.
- Derrière un proxy, l'absence de `SECURE_PROXY_SSL_HEADER` provoque des boucles de redirection avec `SECURE_SSL_REDIRECT`.
- Lancer `migrate` depuis plusieurs conteneurs en même temps peut créer une course.
- Un cache en mémoire locale et des limites de débit donnent à chaque worker un état différent.
- Fuseau horaire et `USE_TZ` : stocker en UTC, convertir à l'affichage.

## Sources

- Django, Deployment checklist : https://docs.djangoproject.com/en/stable/howto/deployment/checklist/
- Django, How to deploy Django : https://docs.djangoproject.com/en/stable/howto/deployment/
- Django, How to use Django with Gunicorn : https://docs.djangoproject.com/en/stable/howto/deployment/wsgi/gunicorn/
- Django, How to deploy with ASGI : https://docs.djangoproject.com/en/stable/howto/deployment/asgi/
- Django, Deploying static files : https://docs.djangoproject.com/en/stable/howto/static-files/deployment/
- Django, Databases (connexions persistantes) : https://docs.djangoproject.com/en/stable/ref/databases/
- Django, Logging : https://docs.djangoproject.com/en/stable/topics/logging/
- The Twelve-Factor App, Config : https://12factor.net/config
