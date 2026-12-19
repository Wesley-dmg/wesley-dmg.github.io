---
title: "SGU : API de gestion universitaire"
description: "SGU, back end d’un système de gestion universitaire en Django : inscriptions, emplois du temps sans conflit, notes, facturation, tâches de fond, 2FA."
date: 2026-12-15
tags: []
language: fr
translationKey: sgu
status: in-service
pillar: backend
stack: ["Django", "PostgreSQL", "Celery", "Redis", "Docker"]
image: ../../../assets/images/projects/sgu.svg
imageAlt: "Schéma sombre du back end d’une gestion universitaire : une grille d’emploi du temps avec un créneau mis en avant, reliée à une API REST, elle-même liée aux notes et à la facturation. Illustration de remplacement."
featured: true
draft: true
---

<!-- REMPLACER : capture réelle du projet (ou schéma validé par Wesley) à la place de cette illustration de remplacement ; mettre à jour `image` et `imageAlt` dans le frontmatter. -->
![Schéma sombre du back end d’une gestion universitaire : une grille d’emploi du temps avec un créneau mis en avant, reliée à une API REST, elle-même liée aux notes et à la facturation. Illustration de remplacement.](../../../assets/images/projects/sgu.svg)

## Le problème

Une université doit gérer les inscriptions, les emplois du temps, la disponibilité des enseignants, les absences, les notes et la facturation. [À COMPLÉTER PAR WESLEY : le problème de l’université, avec vos mots.]

## Ce que Wesley a construit

Wesley a construit l’API back end avec Django et PostgreSQL : inscriptions, emplois du temps sans conflit, notes et facturation (Upwork) ; disponibilité des enseignants et absences (LinkedIn). Les codes WhatsApp et les e-mails partent en tâches de fond (Celery, Redis). Sécurité et qualité : authentification à deux facteurs, limitation de débit, 80 % de couverture de tests, Sentry, Docker. En service depuis fin 2023, d’après sa déclaration.

## Stack

Django, PostgreSQL, Celery, Redis, Docker.

## Statut

En service (à confirmer avec Wesley).

## Lien

Aucun lien pour l’instant : la démo indiquée sur Upwork n’a pas été testée.

## Ce qui manque avant publication

[À COMPLÉTER PAR WESLEY : votre rôle exact (Lead sur Upwork, développeur back end sur LinkedIn) et le périmètre livré ; au moins un chiffre d’usage (étudiants, écoles ou utilisateurs) ; les 80 % de couverture de tests sont une mesure technique, pas un résultat client ; tester la démo avant de la montrer ; des captures et l’accord de l’université.]
