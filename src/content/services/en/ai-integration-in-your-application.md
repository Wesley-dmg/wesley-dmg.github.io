---
title: "AI Integration in Your Application"
description: "Add AI to an existing application with the Claude or OpenAI API: search, summaries, chat or RAG over your documents, with fallbacks, logs and tests."
date: 2026-12-22
tags: ["AI integration", "Claude API integration", "OpenAI API integration", "RAG"]
language: en
translationKey: service-ai-integration
order: 6
serviceType: "AI integration"
heading: "AI integration in your application: Claude, OpenAI, RAG and agents"
lead: "AI integration means adding one useful AI feature (search, summaries, chat, document answers) to software you already run, without rebuilding it."
audience:
  - "Teams with an existing application, Django or not, that loses time on repetitive tasks."
  - "Companies whose documents or data could answer questions that staff or customers keep asking."
problems:
  - "Staff re-read the same documents or retype the same answers."
  - "You tried a chatbot demo, but it invents answers about your business."
  - "You do not know whether AI is worth it for your case."
deliverables:
  - "One AI feature connected to your application through the Claude or OpenAI API."
  - "RAG (answers from your own documents) when the feature needs your data."
  - "Prompts, fallbacks for when the AI fails, and a test on your real data."
  - "Logs, a human validation step where it makes sense, documented code."
steps:
  - { title: "Straight opinion", text: "I tell you whether AI helps in your case, even if the answer is no." }
  - { title: "Small version", text: "A first version on your real data, so you judge on facts." }
  - { title: "Safeguards", text: "Fallbacks, logs, limits, and a human in the loop where needed." }
  - { title: "Handover", text: "Clean code, a README and a proper handover." }
stack: ["Python", "Django", "FastAPI", "Claude API", "OpenAI", "Gemini", "LangChain", "MCP", "RAG", "pgvector", "PostgreSQL", "Celery", "Redis", "Docker"]
priceFactors: ["The target feature: search, summaries, chat.", "The volume and quality of your documents.", "The chosen model and expected usage, which sets the cost of model calls.", "The fallbacks and tests required."]
faq:
  - { question: "Can the AI make up answers?", answer: "Yes, it is a real risk with any model. To reduce it, I make the AI answer from your documents (RAG), ask it to say it does not know when it finds nothing, and add human approval where a mistake would be costly." }
  - { question: "Will my data be sent to a third-party company?", answer: "The passages sent to the model are processed by its provider (for example Anthropic or OpenAI) under its terms. I send only what is necessary. For very sensitive data, we can look at a model running on your own server." }
  - { question: "How much do the model calls cost?", answer: "They are billed by the provider according to usage. I help you estimate this cost before starting, from the expected volume, and I set limits to avoid bad surprises." }
  - { question: "Do I have to change my current application?", answer: "Usually not. I add the feature alongside it, often as a separate service, so your existing code stays intact." }
  - { question: "What is not included?", answer: "The model provider's fees and hosting are not included by default. We clarify each point before starting." }
blog: ["add-ai-to-existing-django-app", "claude-api-python", "claude-vs-openai-api", "rag-donnees-entreprise", "mcp-server-python"]
projects: ["wassa", "ragkit"]
related: ["service-ai-chatbots", "service-process-automation", "service-backend-rest-api"]
---

The goal is a small, measurable improvement rather than an AI showcase. I add the feature next to your application, often as a separate service, so your existing code stays as it is.

Wassa (an assistant with human approval, MVP) and ragkit (a modular RAG toolkit, in progress) show how I work on this. Both pages say what is finished and what is not.

Choosing between Claude and OpenAI depends on the task, the cost and your constraints; the linked comparison explains the criteria.

## When AI is not the right solution

AI is not useful everywhere. If a simple rule is enough (a calculation, a sort, an exact search), an ordinary script costs less and behaves more predictably. If your data is scarce or poorly kept, AI will not get anything reliable out of it. I tell you in the first conversation rather than sell a feature you do not need.

## Your data and confidentiality

When a feature uses a model such as Claude or OpenAI, the passages sent to the model are processed by that provider under its terms. I send only what is necessary, I keep API keys out of the code and I can limit what is transmitted. If your documents are very sensitive, we discuss it before choosing the model, including a model running on your own server. I do not replace legal advice.
