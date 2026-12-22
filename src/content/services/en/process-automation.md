---
title: "Process Automation with Python and AI"
description: "Automate repetitive tasks with Python, with or without AI: reports, e-mails, documents, notifications and data entry, running reliably in the background."
date: 2026-12-22
tags: ["process automation", "Python automation", "AI automation", "business automation"]
language: en
translationKey: service-process-automation
order: 8
serviceType: "Business process automation"
heading: "Business process automation with Python, with or without AI"
lead: "Process automation removes repetitive manual work (copying data, sending messages, producing documents) by letting a program do it reliably and on schedule."
audience:
  - "Small teams that spend hours on the same spreadsheet, e-mail or document tasks."
  - "Businesses that want notifications and reports sent without anyone remembering to do it."
problems:
  - "Data is copied by hand between files and tools, with errors."
  - "Recurring reports and messages depend on one person."
  - "You are unsure whether a task needs AI at all or a simple script."
deliverables:
  - "Automations written in Python, running on a schedule or on an event."
  - "Notifications (e-mail, WhatsApp) and generated documents when relevant."
  - "AI steps (reading, sorting, summarising) only where they bring value, with a human check if needed."
  - "Logs to see what ran, and documented code."
steps:
  - { title: "Observe the task", text: "I list each step, who does it and what goes wrong." }
  - { title: "Choose the simplest tool", text: "A plain script when it is enough; AI only when the task needs understanding text." }
  - { title: "Build and test", text: "Tried on real cases, with safeguards for errors." }
  - { title: "Run and watch", text: "Scheduling, logs and error alerts." }
stack: ["Python", "Django", "Celery", "Django-Q2", "Redis", "n8n", "Zapier", "Claude API", "OpenAI", "Brevo", "Docker", "Sentry"]
priceFactors: ["The number of steps and systems to connect.", "The volume and frequency of runs.", "How much AI is needed, if any.", "The monitoring and alerts required."]
faq:
  - { question: "Which tasks can be automated?", answer: "Repetitive tasks that follow clear rules: copying data between files, sending notifications, producing reports or documents, sorting messages. We list together what is worth doing." }
  - { question: "Do I need AI to automate?", answer: "Rarely. A simple script is often enough, costs less and behaves more predictably. I add AI only when the task requires understanding free text or documents." }
  - { question: "What happens if an automation fails?", answer: "Each run is recorded in logs and errors trigger an alert, so a failure does not stay silent." }
  - { question: "Do you use n8n or Zapier?", answer: "Sometimes: to connect tools you already have quickly, n8n or Zapier can be enough. For a more precise or larger need, I write the automation in Python. I advise you according to your case." }
  - { question: "What is not included?", answer: "Subscriptions to third-party tools and hosting are not included by default. We clarify each point before starting." }
blog: ["office-tasks-python-llm", "ai-agent-vs-chatbot-vs-automation", "django-celery-ai-background-jobs", "price-monitoring-python"]
projects: ["sgu"]
related: ["service-web-scraping", "service-ai-integration", "service-business-management-software"]
---

Most automation does not need AI. A script that reads a file, applies a rule and sends the result is cheaper and more predictable. I add an AI step only when the input is free text, documents or images that a rule cannot handle.

SGU, listed below, runs messages and e-mails as background tasks. The linked articles show five office-task examples and how background jobs work with Django, Celery and Redis.

## Examples of what is possible

These are examples of tasks this service can cover, not completed projects: producing a weekly report from an Excel file and e-mailing it; sending a WhatsApp reminder for each new order; sorting documents received by e-mail and extracting the key information, with a person approving doubtful cases.
