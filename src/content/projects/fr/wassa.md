---
title: "Wassa : un assistant IA avec validation humaine"
description: "Wassa, assistant IA (MVP) qui répond à partir des données de l’entreprise ; le patron approuve, modifie ou refuse chaque réponse. Canal : WhatsApp."
date: 2026-12-15
tags: []
language: fr
translationKey: wassa
status: mvp
pillar: ai
stack: ["Python", "Django", "RAG", "LLM", "WhatsApp Cloud API"]
image: ../../../assets/images/projects/wassa.svg
imageAlt: "Schéma sombre d’un assistant IA avec validation humaine : une conversation avec une réponse proposée et trois boutons (approuver, modifier, refuser) qui mènent au patron, lequel l’envoie sur WhatsApp. Illustration de remplacement."
featured: false
draft: true
---

<!-- REMPLACER : capture réelle du projet (ou schéma validé par Wesley) à la place de cette illustration de remplacement ; mettre à jour `image` et `imageAlt` dans le frontmatter. -->
![Schéma sombre d’un assistant IA avec validation humaine : une conversation avec une réponse proposée et trois boutons (approuver, modifier, refuser) qui mènent au patron, lequel l’envoie sur WhatsApp. Illustration de remplacement.](../../../assets/images/projects/wassa.svg)

## Le problème

Un assistant IA qui répond aux clients peut se tromper. Wassa garde un humain aux commandes : aucune réponse ne part sans l’accord du patron, sauf s’il choisit le mode automatique.

## Ce que Wesley a construit

Un MVP (décembre 2026), déclaré par Wesley, qui répond à partir des données de l’entreprise (RAG avec un modèle de langage). Le patron approuve, modifie ou refuse chaque réponse en un geste, ou passe en mode automatique ou en pause. La saisie vocale et la lecture à voix haute sont incluses. Livré d’abord sur WhatsApp (WhatsApp Cloud API). Construit avec Python et Django. Dans les mots de Wesley (posts LinkedIn) : le commerçant garde WhatsApp Business ; s’il ne répond pas au bout de quelques minutes, Wassa répond avec les informations de la boutique (catalogue, prix, conditions), apprend peu à peu à répondre comme lui, et se retire dès qu’il reprend la main. Wesley a aussi écrit un script d’intégration de chatbot réutilisable (boutique, école, restaurant) en le construisant.

## Stack

Python, Django, RAG, LLM, WhatsApp Cloud API.

## Statut

MVP.

## Lien

Aucun lien de code ou de démo.

## Ce qui manque avant publication

[À COMPLÉTER PAR WESLEY : où se trouve le code (il n’est dans aucun des 18 dépôts exportés) ; des captures ou une courte vidéo ; l’usage réel (client pilote, nombre de conversations) s’il y en a ; confirmer que l’offre RAG d’Upwork repose sur ce produit. Aucun résultat n’est déclaré : un MVP sans mesure ne doit pas en recevoir.]
