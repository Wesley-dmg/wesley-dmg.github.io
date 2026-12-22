---
title: "Migrations Django sûres"
description: "Écrire et relire des migrations Django qui ne verrouillent pas les tables et ne cassent pas le code en cours d'exécution. À utiliser pour ajouter, renommer ou supprimer des champs, créer des index ou écrire des migrations de données."
date: 2026-12-19
tags: ["django", "migrations", "postgresql"]
language: fr
translationKey: django-safe-migrations
category: python-django
kind: skill
license: "CC BY 4.0 (texte), MIT (code)"
draft: false
---

Modifier le schéma de la base par petites étapes réversibles, sûres pendant que la version précédente du code tourne encore. Toujours lire ce qu'une migration exécute réellement avant de l'approuver.

## Quand l'utiliser

- Un changement de modèle demande une migration, ou une migration existante est relue.
- Un déploiement ne doit pas causer d'interruption, ou une table est volumineuse.

## Instructions

1. **Générer, puis lire.** Lancer `python manage.py makemigrations`, ouvrir le fichier, puis `python manage.py sqlmigrate <app> <numéro>` pour voir le SQL. Vérifier qu'aucune réécriture de table ni aucun verrou inattendu n'est impliqué.
2. **Garder l'intégration continue honnête.** Lancer `python manage.py makemigrations --check --dry-run` : la commande échoue quand un changement de modèle n'a pas de migration.
3. **Procéder en étendre puis contracter** pour tout ce que l'ancien code pourrait ne pas supporter :
   - Ajouter la nouvelle colonne nullable (ou avec une valeur par défaut). Déployer le code qui écrit l'ancienne et la nouvelle.
   - Remplir les lignes existantes par lots.
   - Ajouter la contrainte `NOT NULL` ou d'unicité une fois les données propres.
   - Supprimer l'ancienne colonne dans une version ultérieure, quand plus aucun code en cours d'exécution ne la lit.
4. **Renommages.** `RenameField` ou `RenameModel` casse le code encore en cours d'exécution pendant le déploiement. Préférer : ajouter, copier, basculer les lectures, supprimer.
5. **Migrations de données.** Utiliser `RunPython` avec `apps.get_model(...)`, jamais la vraie classe de modèle importée. Toujours fournir une fonction inverse (`migrations.RunPython.noop` s'il n'y a rien à défaire). Traiter les grosses tables par lots.
6. **Séparer schéma et données.** Ne pas mélanger changements de schéma et `RunPython` dans une même migration sous PostgreSQL : on peut obtenir des erreurs « pending trigger events ». Faire deux migrations.
7. **Index sur de grosses tables PostgreSQL.** Utiliser `AddIndexConcurrently` de `django.contrib.postgres.operations` et mettre `atomic = False` sur cette migration.
8. **Valeurs par défaut.** Django applique le `default` d'un champ en Python et le retire de la base après avoir ajouté la colonne. Si la base elle-même doit porter une valeur par défaut, utiliser `db_default`.
9. **Réversibilité.** Indiquer dans la revue si `migrate <app> <précédente>` fonctionne et si des données seraient perdues.

## Pièges

- Ne jamais modifier ni supprimer une migration déjà appliquée dans un environnement partagé. En ajouter une nouvelle.
- Deux branches qui ajoutent chacune une migration créent un conflit : le résoudre avec `makemigrations --merge` et relire le résultat.
- Ne regrouper (squash) que lorsque tous les environnements ont dépassé la plage regroupée.
- `migrate --fake` enregistre une migration sans l'exécuter : à n'utiliser que si l'on sait que le schéma correspond déjà.
- Ne pas lancer `migrate` depuis plusieurs instances en même temps ; en faire une étape unique de la mise en production.
- Définir `AUTH_USER_MODEL` avec un modèle d'utilisateur personnalisé avant la première migration d'un projet.

## Sources

- Django, Migrations : https://docs.djangoproject.com/en/stable/topics/migrations/
- Django, Writing migrations (migrations de données, champs uniques) : https://docs.djangoproject.com/en/stable/howto/writing-migrations/
- Django, Migration operations : https://docs.djangoproject.com/en/stable/ref/migration-operations/
- Django, PostgreSQL specific operations : https://docs.djangoproject.com/en/stable/ref/contrib/postgres/operations/
- Django, Field options (`db_default`) : https://docs.djangoproject.com/en/stable/ref/models/fields/
- Django, django-admin commands : https://docs.djangoproject.com/en/stable/ref/django-admin/
