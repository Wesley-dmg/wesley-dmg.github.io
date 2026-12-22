---
title: "Wassa : assistant IA WhatsApp avec validation humaine"
description: "Wassa, assistant IA (MVP) pour commerçants : il propose la réponse WhatsApp, le patron approuve, modifie ou refuse en un geste. Voix et catalogue."
date: 2026-12-15
tags: ["assistant IA WhatsApp", "chatbot WhatsApp", "validation humaine", "RAG", "assistant pour commerçants"]
language: fr
translationKey: wassa
status: mvp
pillar: ai
stack: ["Python", "Django", "RAG", "LLM", "WhatsApp Cloud API"]
image: ../../../assets/images/projects/wassa.svg
imageAlt: "Schéma sombre d’un assistant IA avec validation humaine : une conversation avec une réponse proposée et trois boutons (approuver, modifier, refuser) qui mènent au patron, lequel l’envoie sur WhatsApp. Illustration."
featured: false
draft: false
---

![Schéma sombre d’un assistant IA avec validation humaine : une conversation avec une réponse proposée et trois boutons (approuver, modifier, refuser) qui mènent au patron, lequel l’envoie sur WhatsApp. Illustration.](../../../assets/images/projects/wassa.svg)

## Le problème

Un assistant IA qui répond aux clients peut se tromper. La plupart des outils répondent seuls et ne passent la main à un humain qu'en cas de doute. Un commerçant, lui, veut garder le contrôle de ce qui part en son nom.

## Ce que j'ai construit

Un MVP (décembre 2026), construit avec Python et Django et testé en conditions réelles sur WhatsApp. Wassa lit le message du client, prépare une réponse à partir des données de l'entreprise (RAG avec un modèle de langage), et c'est le patron qui décide :

- **Approuver, modifier ou refuser** chaque réponse en un geste.
- **Mode automatique ou pause**, quand le patron préfère laisser faire ou tout arrêter.
- **Saisie vocale et lecture à voix haute**, pour répondre sans taper.
- **Catalogue, prix et conditions de la boutique** utilisés pour répondre aux clients.
- **Réponse après quelques minutes** : le commerçant garde WhatsApp Business ; s'il ne répond pas, Wassa répond avec les informations de la boutique, puis se retire dès qu'il reprend la main.
- **Apprentissage du style** : Wassa apprend peu à peu à répondre comme le commerçant.

## Où il peut s'intégrer

WhatsApp d'abord, avec l'API WhatsApp Cloud. Wassa peut aussi s'intégrer à un site web sous forme de widget, et d'autres canaux, comme Telegram ou les autres plateformes de Meta, peuvent être ajoutés. En le construisant, j'ai aussi écrit un script d'intégration de chatbot réutilisable pour une boutique, une école ou un restaurant.

## Données

Je ne stocke aucune donnée de client sans son accord.

## Pour qui

Commerçants et PME du Bénin et d'Afrique de l'Ouest qui reçoivent leurs clients sur WhatsApp et veulent répondre plus vite sans perdre le contrôle.

## Stack

Python, Django, RAG, LLM, WhatsApp Cloud API.

## Statut

MVP, testé sur WhatsApp. Pas encore de déploiement public.

## Lien

Pas de démo publique pour l'instant.
