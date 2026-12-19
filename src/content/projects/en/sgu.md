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
imageAlt: "Dark schematic of a university management back end: a timetable grid with one highlighted slot connected to a REST API node, which links to grades and billing. Illustration."
featured: true
draft: false
---

![Dark schematic of a university management back end: a timetable grid with one highlighted slot connected to a REST API node, which links to grades and billing. Illustration.](../../../assets/images/projects/sgu.svg)

## The problem

A university has to manage enrolments, timetables, teacher availability, absences, grades and invoicing.

## What Wesley built

Wesley built the back end API with Django and PostgreSQL: enrolments, conflict-free timetables, grades and invoicing (Upwork); teacher availability and absences (LinkedIn). WhatsApp codes and e-mails are sent as background tasks (Celery, Redis). Security and quality: two-factor authentication, rate limiting, 80% test coverage, Sentry, Docker. Declared in service since late 2023.

## Stack

Django, PostgreSQL, Celery, Redis, Docker.

## Status

In service.

## Link

No link yet: the demo declared on Upwork has not been tested.

