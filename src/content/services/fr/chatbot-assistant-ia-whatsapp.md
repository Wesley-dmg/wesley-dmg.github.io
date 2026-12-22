---
title: "Chatbot IA et assistant WhatsApp pour PME"
description: "Chatbot IA ou assistant pour votre site ou WhatsApp : il répond à partir de vos documents, dit quand il ne sait pas, et une personne peut valider les réponses."
date: 2026-12-22
tags: ["chatbot IA", "chatbot WhatsApp", "assistant IA pour entreprise", "validation humaine"]
language: fr
translationKey: service-ai-chatbots
order: 7
serviceType: "Développement de chatbot"
heading: "Chatbot IA et assistant WhatsApp pour votre entreprise, avec validation humaine"
lead: "Un assistant IA répond à vos clients ou à votre équipe à partir de vos propres documents, sur votre site ou sur WhatsApp, et peut attendre qu'une personne approuve chaque réponse avant l'envoi."
audience:
  - "Entreprises dont les clients posent sans cesse les mêmes questions sur WhatsApp ou sur le site."
  - "Équipes avec des documents internes (procédures, FAQ, catalogues) difficiles à fouiller."
problems:
  - "Les messages s'accumulent et les réponses arrivent tard."
  - "Un chatbot générique invente des réponses sur votre entreprise."
  - "Vous voulez un assistant, mais vous voulez garder la main sur ce qui est dit."
deliverables:
  - "Un assistant qui répond à partir de vos PDF, fichiers Word, FAQ ou site."
  - "Il dit qu'il ne sait pas plutôt que d'inventer, et peut renvoyer vers une personne."
  - "Une validation humaine configurable : approuver, modifier ou refuser chaque réponse, ou passer en automatique ou en pause."
  - "Un canal de messagerie (WhatsApp ou autre) ou un chat intégré, et un guide de mise à jour."
steps:
  - { title: "Choisir le périmètre", text: "Quelles questions, quels documents, quel canal." }
  - { title: "Préparer vos données", text: "Vos documents deviennent la seule source de réponses." }
  - { title: "Tester avec de vraies questions", text: "Les réponses fausses ou manquantes sont corrigées avant l'usage réel." }
  - { title: "Lancer en gardant le contrôle", text: "Réglages de validation, interrupteur de pause et journaux." }
stack: ["Python", "Django", "RAG", "Claude API", "OpenAI", "WhatsApp Cloud API", "Twilio", "Telegram", "pgvector", "PostgreSQL", "Celery", "Redis"]
priceFactors: ["Les sources de connaissance : documents, FAQ, site web.", "Le canal : site, WhatsApp ou autre.", "La validation des réponses par une personne.", "Les langues à gérer."]
faq:
  - { question: "Le chatbot peut-il répondre faux ?", answer: "Il répond uniquement à partir de vos documents. Quand il ne trouve rien, il dit qu'il ne sait pas ou renvoie vers une personne. Aucune IA n'est parfaite : c'est pourquoi la validation humaine existe." }
  - { question: "Puis-je valider les réponses avant qu'elles partent ?", answer: "Oui. Vous pouvez approuver, modifier ou refuser chaque réponse, ou passer l'assistant en mode automatique ou en pause, selon votre confiance." }
  - { question: "Sur quels canaux peut-il fonctionner ?", answer: "Sur WhatsApp, sur un chat intégré à votre site, et selon le besoin sur Telegram. Le canal est choisi avec vous au départ." }
  - { question: "Comment mettre à jour ses connaissances ?", answer: "Vos documents sont la seule source de réponses. Quand ils changent, vous les remplacez et j'explique comment mettre à jour l'assistant." }
  - { question: "Qu'est-ce qui n'est pas inclus ?", answer: "Les frais de WhatsApp Business, du fournisseur du modèle et de l'hébergement ne sont pas inclus par défaut. Nous précisons chaque point avant de commencer." }
blog: ["assistant-ia-whatsapp-pme", "ai-agent-vs-chatbot-vs-automation", "rag-donnees-entreprise", "creer-agent-ia-claude-python"]
projects: ["wassa", "ragkit"]
related: ["service-ai-integration", "service-process-automation", "service-web-application"]
---

Wassa, listé plus bas, est un MVP de ce type d'assistant : il répond à partir des données d'une entreprise, et le patron approuve, modifie ou refuse chaque réponse en un geste, ou le met en mode automatique ou en pause. Il a d'abord été livré sur WhatsApp.

Savoir si vous avez besoin d'un chatbot, d'un agent ou d'une simple automatisation n'est pas toujours évident ; l'article lié vous aide à décider avant de dépenser quoi que ce soit.

## Vos données et la confidentialité

Un assistant lit vos documents pour répondre. Les passages utiles sont envoyés au modèle choisi (par exemple Claude ou OpenAI), qui les traite selon ses conditions. Je n'envoie que le nécessaire, je garde les clés hors du code et les conversations sont conservées dans des journaux que vous pouvez consulter. Pour des documents très sensibles, nous en parlons avant de choisir le modèle. Je ne remplace pas un avis juridique.
