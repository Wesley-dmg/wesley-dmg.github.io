---
title: "AI Chatbots and WhatsApp Assistants"
description: "AI chatbot or assistant for your website or WhatsApp: it answers from your own documents, admits when it does not know, and a person can validate replies."
date: 2026-12-22
tags: ["AI chatbot", "WhatsApp chatbot", "AI assistant for business", "human in the loop"]
language: en
translationKey: service-ai-chatbots
order: 7
serviceType: "Chatbot development"
heading: "AI chatbots and assistants for your website or WhatsApp, with human validation"
lead: "An AI assistant answers customers or staff from your own documents, on your website or on WhatsApp, and can wait for a person to approve each answer before it is sent."
audience:
  - "Businesses whose customers keep asking the same questions on WhatsApp or on the website."
  - "Teams with internal documents (procedures, FAQ, catalogues) that people struggle to search."
problems:
  - "Messages pile up and answers come late."
  - "A generic chatbot invents answers about your business."
  - "You want an assistant, but you want to keep control of what is said."
deliverables:
  - "An assistant that answers from your PDFs, Word files, FAQ or site."
  - "It says it does not know, rather than inventing, and can refer to a person."
  - "Human validation that is configurable: approve, edit or refuse each answer, or switch to automatic or pause."
  - "One messaging channel (WhatsApp or another) or an embedded chat, plus an update guide."
steps:
  - { title: "Choose the scope", text: "Which questions, which documents, which channel." }
  - { title: "Prepare your data", text: "Your documents become the only source of answers." }
  - { title: "Test with real questions", text: "Wrong or missing answers are fixed before real use." }
  - { title: "Launch with control", text: "Validation settings, pause switch and logs." }
stack: ["Python", "Django", "RAG", "Claude API", "OpenAI", "WhatsApp Cloud API", "Twilio", "Telegram", "pgvector", "PostgreSQL", "Celery", "Redis"]
priceFactors: ["The knowledge sources: documents, FAQ, website.", "The channel: website, WhatsApp or other.", "Human approval of answers.", "The languages to support."]
faq:
  - { question: "Can the chatbot give wrong answers?", answer: "It answers only from your documents. When it finds nothing, it says it does not know or hands over to a person. No AI is perfect, which is why human approval exists." }
  - { question: "Can I approve answers before they are sent?", answer: "Yes. You can approve, edit or refuse each answer, or switch the assistant to automatic or paused mode, depending on your confidence." }
  - { question: "Which channels can it run on?", answer: "On WhatsApp, in a chat built into your website, and on Telegram if needed. The channel is chosen with you at the start." }
  - { question: "How do I update what it knows?", answer: "Your documents are its only source of answers. When they change, you replace them and I explain how to update the assistant." }
  - { question: "What is not included?", answer: "WhatsApp Business fees, the model provider's fees and hosting are not included by default. We clarify each point before starting." }
blog: ["assistant-ia-whatsapp-pme", "ai-agent-vs-chatbot-vs-automation", "rag-donnees-entreprise", "creer-agent-ia-claude-python"]
projects: ["wassa", "ragkit"]
related: ["service-ai-integration", "service-process-automation", "service-web-application"]
---

Wassa, listed below, is an MVP of this kind of assistant: it answers from a company's data, and the owner approves, edits or refuses each answer in one gesture, or puts it in automatic or paused mode. It was delivered first on WhatsApp.

Whether you need a chatbot, an agent or a simple automation is not always obvious; the linked article helps you decide before spending anything.

## Your data and confidentiality

An assistant reads your documents to answer. The useful passages are sent to the chosen model (for example Claude or OpenAI), which processes them under its terms. I send only what is necessary, I keep keys out of the code, and conversations are kept in logs you can review. For very sensitive documents, we discuss it before choosing the model. I do not replace legal advice.
