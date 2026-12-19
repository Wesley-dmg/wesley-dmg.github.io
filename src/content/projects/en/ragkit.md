---
title: "ragkit: a modular RAG toolkit"
description: "ragkit, a modular Python toolkit for retrieval-augmented generation: several vector stores, cited sources, no answer without a relevant passage."
date: 2026-12-15
tags: []
language: en
translationKey: ragkit
status: in-progress
pillar: ai
stack: ["Python", "pgvector", "Qdrant", "Chroma", "Ollama"]
image: ../../../assets/images/projects/ragkit.svg
imageAlt: "Dark schematic of a retrieval-augmented generation flow: documents, chunks, a highlighted vector store, retrieval with reranking, then an answer with cited sources. Placeholder illustration."
featured: true
draft: true
---

<!-- REMPLACER : capture réelle du projet (ou schéma validé par Wesley) à la place de cette illustration de remplacement ; mettre à jour `image` et `imageAlt` dans le frontmatter. -->
![Dark schematic of a retrieval-augmented generation flow: documents, chunks, a highlighted vector store, retrieval with reranking, then an answer with cited sources. Placeholder illustration.](../../../assets/images/projects/ragkit.svg)

## The problem

An assistant that answers from a company’s documents must not invent. ragkit is built so that it says nothing when no passage is relevant, and cites its sources when it answers.

## What Wesley built

A modular Python toolkit for retrieval-augmented generation (RAG), started on 14 December 2026. It targets several model providers (Claude, OpenAI, Groq, Mistral, Gemini, Ollama), several vector stores (pgvector, Qdrant, Chroma, in-memory), multi-tenant use, hybrid search, reranking, citations and evaluation. Tested for real so far: in-memory, Chroma, Qdrant, PostgreSQL with pgvector, Groq, Ollama, PDF files and a test page. Not yet tested for real: OpenAI, Claude, Gemini and the other online providers.

## Stack

Python, pgvector, Qdrant, Chroma, Ollama, Groq.

## Status

In progress.

## Link

The repository is private for now; no link.

## Still missing before publication

[TO COMPLETE BY WESLEY : the problem in your own words; whether to make the repository public (check that no key is in the Git history first); a real usage example; screenshots of the test page. Do not present OpenAI, Claude, Gemini and the other online providers as validated until they are tested.]
