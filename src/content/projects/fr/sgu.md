---
title: "SGU : API de gestion universitaire et de scolarité"
description: "SGU, API de gestion universitaire en Django : inscriptions, emplois du temps sans conflit, notes, relevés PDF, frais de scolarité, absences, 2FA."
date: 2026-12-15
tags: ["gestion universitaire", "logiciel de scolarité", "API REST", "emploi du temps", "Django"]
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

Un établissement d'enseignement supérieur doit gérer les inscriptions, les emplois du temps, la disponibilité des enseignants, les absences, les notes et les frais de scolarité, souvent dans des fichiers séparés.

## Ce que j'ai construit

J'ai construit l'API back end avec Django et PostgreSQL. Le site web de l'établissement s'appuie dessus. Elle couvre :

- **Inscriptions** des étudiants.
- **Emplois du temps sans conflit**, en tenant compte de la disponibilité des enseignants.
- **Notes**, avec des bulletins ou relevés de notes générés en PDF.
- **Frais de scolarité** : facturation, suivi des paiements et reçus.
- **Absences** des étudiants.
- **Rôles** : étudiant, enseignant et administration, chacun avec ses droits.
- **Notifications** : les codes WhatsApp et les e-mails partent en tâches de fond (Celery, Redis), pour que l'API reste rapide.

## Sécurité et qualité

Authentification à deux facteurs, limitation de débit, 80 % de couverture de tests, suivi des erreurs avec Sentry, déploiement avec Docker, et une API documentée (OpenAPI).

## Pour qui

Conçue pour un établissement d'enseignement supérieur privé, qui n'est pas nommé ici.

## Stack

Django, PostgreSQL, Celery, Redis, Docker.

## Statut

En service depuis fin 2023.

## Lien

Pas de démo publique pour l'instant.
