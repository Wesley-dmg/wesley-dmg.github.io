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
imageAlt: "Schéma sombre du back end d’une gestion universitaire : une grille d’emploi du temps avec un créneau mis en avant, reliée à une API REST, elle-même liée aux notes et à la facturation. Illustration."
featured: true
draft: false
---

![Schéma sombre du back end d’une gestion universitaire : une grille d’emploi du temps avec un créneau mis en avant, reliée à une API REST, elle-même liée aux notes et à la facturation. Illustration.](../../../assets/images/projects/sgu.svg)

## Le problème

Une université doit gérer les inscriptions, les emplois du temps, la disponibilité des enseignants, les absences, les notes et la facturation.

## Ce que Wesley a construit

Wesley a construit l’API back end avec Django et PostgreSQL : inscriptions, emplois du temps sans conflit, notes et facturation (Upwork) ; disponibilité des enseignants et absences (LinkedIn). Les codes WhatsApp et les e-mails partent en tâches de fond (Celery, Redis). Sécurité et qualité : authentification à deux facteurs, limitation de débit, 80 % de couverture de tests, Sentry, Docker. En service depuis fin 2023, d’après sa déclaration.

## Stack

Django, PostgreSQL, Celery, Redis, Docker.

## Statut

En service.

## Lien

Aucun lien pour l’instant : la démo indiquée sur Upwork n’a pas été testée.

