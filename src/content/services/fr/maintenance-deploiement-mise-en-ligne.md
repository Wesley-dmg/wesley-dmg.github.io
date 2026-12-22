---
title: "Maintenance, déploiement et mise en ligne"
description: "Mettre en ligne votre application Django ou Python et la garder en bonne santé : déploiement Docker, vérifications automatiques, suivi des erreurs et corrections."
date: 2026-12-22
tags: ["déploiement", "maintenance de site web", "Docker", "déployer une application Django"]
language: fr
translationKey: service-maintenance-deployment
order: 10
serviceType: "Déploiement et maintenance d'applications"
heading: "Maintenance, déploiement et mise en ligne de votre application"
lead: "Le déploiement met votre application en ligne de façon sûre ; la maintenance la garde à jour, surveillée et corrigée après le lancement."
audience:
  - "Propriétaires d'une application Python ou Django pas encore en ligne, ou que personne ne maintient."
  - "Équipes qui veulent des mises en production automatiques et répétables plutôt que des envois manuels."
problems:
  - "L'application fonctionne sur un ordinateur mais n'est pas en ligne."
  - "Les mises à jour sont risquées parce que rien n'est testé ni automatisé."
  - "Des erreurs surviennent en production et personne ne les voit."
deliverables:
  - "Le déploiement de l'application, empaquetée avec Docker."
  - "Des vérifications et des mises en production automatiques (GitHub Actions)."
  - "Un suivi des erreurs (Sentry) pour voir les problèmes tôt."
  - "Mises à jour, corrections et un court document de passation."
steps:
  - { title: "Examiner l'application", text: "Ce qui tourne, ce dont elle dépend et ce qui peut casser." }
  - { title: "Préparer la mise en production", text: "Configuration sans secret dans le code, empaquetage et tests." }
  - { title: "Ouvrir en ligne", text: "Déploiement, vérifications sur le site en ligne et plan de retour arrière." }
  - { title: "Maintenir", text: "Surveillance, mises à jour et corrections selon ce qui est convenu." }
stack: ["Docker", "Docker Compose", "GitHub Actions", "Linux", "Nginx", "Gunicorn", "Render", "Railway", "Vercel", "AWS", "OVH", "Cloudflare", "Sentry", "Python", "Django", "PostgreSQL"]
priceFactors: ["La taille et l'état de l'application.", "La fréquence des mises à jour et du suivi.", "L'hébergement choisi.", "Le niveau de réactivité attendu."]
faq:
  - { question: "Quel hébergement me conseillez-vous ?", answer: "Cela dépend de votre application et de votre budget. Selon le cas : une plateforme comme Render, Railway ou Vercel pour aller vite, ou un serveur privé (VPS, par exemple chez OVH) pour plus de contrôle. Je vous explique le compromis avant de choisir." }
  - { question: "Pouvez-vous reprendre une application que je n'ai pas faite ?", answer: "Souvent oui. Je commence par examiner ce qui tourne et ce qui peut casser, puis je vous dis ce qui est faisable avant de m'engager." }
  - { question: "Comment les mises à jour sont-elles faites sans risque ?", answer: "Des vérifications automatiques tournent avant chaque mise en production, et un plan de retour arrière permet de revenir à la version précédente si besoin." }
  - { question: "Que comprend la maintenance ?", answer: "Surveillance des erreurs, mises à jour et corrections, selon ce que nous convenons ensemble. Le périmètre est écrit avant de commencer." }
  - { question: "Qu'est-ce qui n'est pas inclus ?", answer: "Les frais d'hébergement, de nom de domaine et d'outils tiers ne sont pas inclus par défaut. Nous précisons chaque point avant de commencer." }
projects: ["sgu"]
related: ["service-web-application", "service-backend-rest-api", "service-business-website"]
---

Une application déployée doit pouvoir être modifiée sans danger. Je l'empaquette pour que la même version tourne partout, je lance des vérifications automatiques avant chaque mise en production et je mets en place un suivi des erreurs pour que les pannes soient visibles.

SGU, listé plus bas, tourne avec Docker et un suivi des erreurs.

## Exemples de ce qui est possible

Ce sont des exemples de ce que ce service peut couvrir : mettre en ligne une application Django qui ne tourne que sur un ordinateur, automatiser les mises à jour pour qu'elles ne se fassent plus à la main, ou ajouter un suivi des erreurs pour voir les pannes avant les clients.
