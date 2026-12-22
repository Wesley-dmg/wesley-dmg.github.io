---
title: "SGU: university management and student records API"
description: "SGU, Django back end API for university management: enrolment, conflict-free timetables, grades, PDF transcripts, tuition fees, absences, two-factor login."
date: 2026-12-15
tags: ["university management", "student information system", "REST API", "timetable", "Django"]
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

A higher-education institution has to manage enrolments, timetables, teacher availability, absences, grades and tuition fees, often in separate files.

## What I built

I built the back end API with Django and PostgreSQL. The institution's website relies on it. It covers:

- **Enrolment** of students.
- **Conflict-free timetables**, taking teacher availability into account.
- **Grades**, with report cards or transcripts generated as PDF.
- **Tuition fees**: invoicing, payment tracking and receipts.
- **Student absences**.
- **Roles**: student, teacher and administration, each with their own permissions.
- **Notifications**: WhatsApp codes and e-mails are sent as background tasks (Celery, Redis), so the API stays fast.

## Security and quality

Two-factor authentication, rate limiting, 80% test coverage, error tracking with Sentry, deployment with Docker, and a documented API (OpenAPI).

## Who it is for

Built for a private higher-education institution, which is not named here.

## Stack

Django, PostgreSQL, Celery, Redis, Docker.

## Status

In service since late 2023.

## Link

No public demo for now.
