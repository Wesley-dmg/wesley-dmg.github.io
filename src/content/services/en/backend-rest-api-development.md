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
stack: ["Python", "Django", "Django REST Framework", "Django Ninja", "FastAPI", "PostgreSQL", "Celery", "Django-Q2", "Redis", "Docker", "GitHub Actions", "Sentry"]
priceFactors: ["The number of endpoints and business rules.", "Authentication and role-based permissions.", "Background jobs and integrations.", "The level of tests and documentation expected."]
faq:
  - { question: "Django or FastAPI: how do you choose?", answer: "Django with Django REST Framework fits when an admin area and a rich data model are also needed. FastAPI fits a light, fast API. Django Ninja is a good middle ground for a lighter Django API. We choose together depending on your project." }
  - { question: "Will the API be documented?", answer: "Yes. The endpoints are documented so your team or another developer can use them without asking me." }
  - { question: "Can you take over an existing backend?", answer: "Often yes. I start by reading the code and data, then tell you honestly what can be kept, fixed or rewritten before I commit." }
  - { question: "How is security handled?", answer: "Authentication, role-based permissions and data validation are planned from the start, not added at the end. Secrets stay out of the code." }
  - { question: "What is not included?", answer: "The interface (website or mobile app), hosting and the fees of external services (payment, messaging) are not included by default. We clarify each point before starting." }
blog: ["django-celery-ai-background-jobs", "etude-de-cas-cartographie-sites-telecoms"]
projects: ["sgu", "telecom-compliance-platform"]
related: ["service-web-application", "service-ai-integration", "service-maintenance-deployment"]
---

Two of my projects show this kind of work. SGU is the back end of a university management system built with Django: enrolments, conflict-free timetables, grades, billing, background jobs and two-factor authentication. The telecom-site compliance platform tracks the status of thousands of sites with an interactive map and statistics (anonymised case, in service since 2024). Both are linked below.

I choose the tool for the project. Django with Django REST Framework when an admin area and a rich data model are also needed. Django Ninja when I want a lighter, well-typed Django API. FastAPI for a fast, asynchronous API with no need for an admin.

## Connecting your application to other services

A backend is often the bridge between your application and the outside world. I can connect your API to WhatsApp Business, Telegram or the Meta APIs for messages and notifications, to Mobile Money through solutions such as FedaPay or KKiaPay for payments, and to e-mail or SMS services such as Brevo or Twilio. Each integration is tested with failure cases (service unavailable, payment declined) before going live.
