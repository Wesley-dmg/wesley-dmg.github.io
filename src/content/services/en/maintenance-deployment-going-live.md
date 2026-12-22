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
faq:
  - { question: "Which hosting do you recommend?", answer: "It depends on your application and budget. Depending on the case: a platform such as Render, Railway or Vercel to go fast, or a private server (VPS, for example at OVH) for more control. I explain the trade-off before choosing." }
  - { question: "Can you take over an application you did not build?", answer: "Often yes. I start by examining what runs and what can break, then tell you what is feasible before I commit." }
  - { question: "How are updates done without risk?", answer: "Automatic checks run before each release, and a rollback plan lets you return to the previous version if needed." }
  - { question: "What does maintenance include?", answer: "Error monitoring, updates and fixes, according to what we agree on together. The scope is written down before starting." }
  - { question: "What is not included?", answer: "Hosting, domain name and third-party tool fees are not included by default. We clarify each point before starting." }
projects: ["sgu"]
related: ["service-web-application", "service-backend-rest-api", "service-business-website"]
---

A deployed application must be safe to change. I package it so the same version runs everywhere, run automated checks before each release and set up error tracking so failures are visible.

SGU, listed below, runs with Docker and error tracking.

## Examples of what is possible

These are examples of what this service can cover: putting online a Django application that only runs on one computer, automating updates so they are no longer done by hand, or adding error tracking to see outages before your customers do.
