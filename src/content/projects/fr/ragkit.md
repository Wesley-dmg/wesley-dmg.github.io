---
title: "ragkit : une boîte à outils RAG modulaire"
description: "ragkit, boîte à outils Python modulaire de génération augmentée par la recherche : plusieurs bases vectorielles, sources citées, pas de réponse sans passage."
date: 2026-12-15
tags: []
language: fr
translationKey: ragkit
status: in-progress
pillar: ai
stack: ["Python", "pgvector", "Qdrant", "Chroma", "Ollama"]
image: ../../../assets/images/projects/ragkit.svg
imageAlt: "Schéma sombre d’un flux de génération augmentée par la recherche : documents, fragments, base vectorielle mise en avant, recherche avec reclassement, puis réponse avec sources citées. Illustration de remplacement."
featured: true
draft: true
---

<!-- REMPLACER : capture réelle du projet (ou schéma validé par Wesley) à la place de cette illustration de remplacement ; mettre à jour `image` et `imageAlt` dans le frontmatter. -->
![Schéma sombre d’un flux de génération augmentée par la recherche : documents, fragments, base vectorielle mise en avant, recherche avec reclassement, puis réponse avec sources citées. Illustration de remplacement.](../../../assets/images/projects/ragkit.svg)

## Le problème

Un assistant qui répond à partir des documents d’une entreprise ne doit pas inventer. ragkit est conçu pour ne rien répondre quand aucun passage n’est pertinent, et pour citer ses sources quand il répond.

## Ce que Wesley a construit

Une boîte à outils Python modulaire de génération augmentée par la recherche (RAG), commencée le 14 décembre 2026. Elle vise plusieurs fournisseurs de modèles (Claude, OpenAI, Groq, Mistral, Gemini, Ollama), plusieurs bases vectorielles (pgvector, Qdrant, Chroma, mémoire), le multi-tenant, la recherche hybride, le reclassement, les citations et l’évaluation. Testé en réel pour l’instant : mémoire, Chroma, Qdrant, PostgreSQL avec pgvector, Groq, Ollama, fichiers PDF et une page de test. Pas encore testé en réel : OpenAI, Claude, Gemini et les autres fournisseurs en ligne.

## Stack

Python, pgvector, Qdrant, Chroma, Ollama, Groq.

## Statut

En cours.

## Lien

Le dépôt est privé pour l’instant ; pas de lien.

## Ce qui manque avant publication

[À COMPLÉTER PAR WESLEY : le problème avec vos mots ; publier ou non le dépôt (vérifier d’abord qu’aucune clé n’est dans l’historique Git) ; un exemple d’usage réel ; des captures de la page de test. Ne pas présenter OpenAI, Claude, Gemini et les autres fournisseurs en ligne comme validés tant qu’ils ne sont pas testés.]
