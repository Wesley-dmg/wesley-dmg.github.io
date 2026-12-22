---
title: "Maintenance, Deployment and Going Live"
description: "Put your Django or Python application online and keep it healthy: Docker deployment, automated checks, error tracking, updates and fixes after launch."
date: 2026-12-22
tags: ["deployment", "website maintenance", "Docker", "Django deployment"]
language: en
translationKey: service-maintenance-deployment
order: 10
serviceType: "Application deployment and maintenance"
heading: "Maintenance, deployment and going live for your application"
lead: "Deployment puts your application online securely; maintenance keeps it updated, monitored and fixed after launch."
audience:
  - "Owners of a Python or Django application that is not online yet, or that nobody maintains."
  - "Teams who want automated, repeatable releases instead of manual uploads."
problems:
  - "The application works on one computer but is not online."
  - "Updates are risky because nothing is tested or automated."
  - "Errors happen in production and nobody sees them."
deliverables:
  - "Deployment of the application, packaged with Docker."
  - "Automated checks and releases (GitHub Actions)."
  - "Error tracking (Sentry) so problems are seen early."
  - "Updates, fixes and a short handover document."
steps:
  - { title: "Review the application", text: "What runs, what it depends on, and what can break." }
  - { title: "Prepare the release", text: "Configuration without secrets in the code, packaging and tests." }
  - { title: "Go live", text: "Deployment, checks on the live site and rollback plan." }
  - { title: "Maintain", text: "Monitoring, updates and fixes as agreed." }
stack: ["Docker", "Docker Compose", "GitHub Actions", "Linux", "Nginx", "Gunicorn", "Render", "Railway", "Vercel", "AWS", "OVH", "Cloudflare", "Sentry", "Python", "Django", "PostgreSQL"]
priceFactors: ["The size and condition of the application.", "How often updates and monitoring are needed.", "The hosting you choose.", "The level of responsiveness expected."]
projects: ["sgu"]
related: ["service-web-application", "service-backend-rest-api", "service-business-website"]
---

A deployed application must be safe to change. I package it so the same version runs everywhere, run automated checks before each release and set up error tracking so failures are visible.

SGU, listed below, runs with Docker and error tracking.
