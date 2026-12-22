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
projects: ["sgu"]
related: ["service-web-application", "service-backend-rest-api", "service-business-website"]
---

Une application déployée doit pouvoir être modifiée sans danger. Je l'empaquette pour que la même version tourne partout, je lance des vérifications automatiques avant chaque mise en production et je mets en place un suivi des erreurs pour que les pannes soient visibles.

SGU, listé plus bas, tourne avec Docker et un suivi des erreurs.
