---
title: "SGU: university management API"
description: "SGU, back end of a university management system in Django: enrolment, conflict-free timetables, grades, invoicing, background jobs, two-factor login."
date: 2026-12-15
tags: []
language: en
translationKey: sgu
status: in-service
pillar: backend
stack: ["Django", "PostgreSQL", "Celery", "Redis", "Docker"]
image: ../../../assets/images/projects/sgu.svg
imageAlt: "Dark schematic of a university management back end: a timetable grid with one highlighted slot connected to a REST API node, which links to grades and billing. Placeholder illustration."
featured: true
draft: true
---

<!-- REMPLACER : capture réelle du projet (ou schéma validé par Wesley) à la place de cette illustration de remplacement ; mettre à jour `image` et `imageAlt` dans le frontmatter. -->
![Dark schematic of a university management back end: a timetable grid with one highlighted slot connected to a REST API node, which links to grades and billing. Placeholder illustration.](../../../assets/images/projects/sgu.svg)

## The problem

A university has to manage enrolments, timetables, teacher availability, absences, grades and invoicing. [TO COMPLETE BY WESLEY : the problem the university had, in your own words.]

## What Wesley built

Wesley built the back end API with Django and PostgreSQL: enrolments, conflict-free timetables, grades and invoicing (Upwork); teacher availability and absences (LinkedIn). WhatsApp codes and e-mails are sent as background tasks (Celery, Redis). Security and quality: two-factor authentication, rate limiting, 80% test coverage, Sentry, Docker. Declared in service since late 2023.

## Stack

Django, PostgreSQL, Celery, Redis, Docker.

## Status

In service (to confirm with Wesley).

## Link

No link yet: the demo declared on Upwork has not been tested.

## Still missing before publication

[TO COMPLETE BY WESLEY : your exact role (Lead on Upwork, back-end developer on LinkedIn) and the delivered scope; at least one usage figure (students, schools or users); the 80% test coverage is a technical measure, not a client result; test the demo before showing it; screenshots and the university’s agreement.]
