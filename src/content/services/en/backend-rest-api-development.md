---
title: "Backend and REST API with Django or FastAPI"
description: "Backend and REST API development with Python: Django REST framework or FastAPI, authentication, documented endpoints, background tasks and tests."
date: 2026-12-22
tags: ["REST API", "Django REST framework", "FastAPI", "Python backend developer"]
language: en
translationKey: service-backend-rest-api
order: 5
serviceType: "Backend and API development"
heading: "Backend and REST API development with Django and FastAPI"
lead: "The backend is the part of an application you do not see: data, rules, accounts and the REST API that web and mobile apps talk to."
audience:
  - "Teams with a mobile or web front end that needs a reliable API behind it."
  - "Companies that want to connect their tools through an API."
  - "Founders who need a clean backend before building the interface."
problems:
  - "The front end waits for an API that does not exist yet."
  - "An existing backend is hard to change and nobody dares to touch it."
  - "Slow jobs block the application."
  - "Access rights and security were added as an afterthought."
deliverables:
  - "A REST API with documented endpoints."
  - "Authentication and permissions per user role."
  - "Background tasks for e-mails, notifications and heavy jobs."
  - "Automated tests, containerised deployment and documented code."
steps:
  - { title: "Agree on the contract", text: "The list of endpoints and data formats, before the front end is built against it." }
  - { title: "Build the data layer", text: "Models, validation and business rules." }
  - { title: "Secure and test", text: "Authentication, rate limiting where needed, tests on critical paths." }
  - { title: "Deploy and monitor", text: "Docker, automated checks and error tracking." }
stack: ["Python", "Django", "FastAPI", "PostgreSQL", "Celery", "Redis", "Docker", "GitHub Actions", "Sentry"]
blog: ["django-celery-ai-background-jobs", "etude-de-cas-cartographie-sites-telecoms"]
projects: ["sgu", "telecom-compliance-platform"]
related: ["service-web-application", "service-ai-integration", "service-maintenance-deployment"]
---

I choose between Django (with its REST framework) and FastAPI depending on the project: Django when you also need an admin area and a rich data model, FastAPI for a lean, fast API.

SGU, listed below, is an API for university management with background tasks, Docker and error tracking. It shows the kind of backend this page describes.
