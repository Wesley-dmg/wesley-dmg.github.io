---
title: "ragkit: an AI assistant that cites its sources"
description: "ragkit, a Python RAG toolkit: it answers questions about a company's documents, cites its sources and says so when the information is not there."
date: 2026-12-15
updated: 2026-12-24
tags: ["RAG", "AI assistant", "hybrid search", "answers with sources", "FastAPI"]
language: en
translationKey: ragkit
status: in-progress
pillar: ai
stack: ["Python", "FastAPI", "sentence-transformers", "ChromaDB", "Qdrant", "PostgreSQL + pgvector", "Groq", "JavaScript"]
image: ../../../assets/images/projects/ragkit-carte.webp
imageAlt: "A question to ragkit about the price of a plan, the answer with numbered references and the start of the source list."
summary:
  need: "Find a reliable answer quickly across scattered price lists, terms and guides."
  solution: "An assistant that answers from your documents and shows every passage it used."
  result: "A working local demo and about 300 automated tests."
faq:
  - { question: "What is ragkit?", answer: "ragkit is a Python toolkit for RAG (retrieval-augmented generation) created by Wesley Domingo. It answers questions about a company's documents and cites the passages it used." }
  - { question: "What happens when the answer is not in the documents?", answer: "If no passage is relevant enough, ragkit says it could not find the information, without calling the AI model." }
  - { question: "Which files can be added?", answer: "Text, PDF, Word, Excel and CSV files. Scanned PDFs need an optional text recognition step." }
  - { question: "Can it be used without writing Python?", answer: "Yes. ragkit works as a Python module or through an HTTP API that a website or application written in another language can call." }
featured: true
draft: false
---

<figure class="figure-wide">

![The ragkit page: a question about the price of a plan, the answer with numbered references, and the document passages shown below.](../../../assets/images/projects/ragkit-reponse-sources.webp)

<figcaption>A question, an answer, its sources. The documents shown belong to a fictional company, Brightwave.</figcaption>
</figure>

## The problem

The answers your customers and team need are scattered across price lists, return terms and troubleshooting guides. An AI assistant only helps if you can check where its answer comes from, and if it can say "I could not find it".

## The journey, in pictures

### 1. You ask your question

Write the way you speak. The search understands meaning, spots exact words and tolerates typos.

![The ragkit home screen: sample questions to click about the documents of a fictional company.](../../../assets/images/projects/ragkit-question.webp)

### 2. The answer comes with its sources

Each number matches a passage from your documents, shown under the answer. You can check it at a glance.

![The source list under an answer: the name of each document and the exact passage, including a price table.](../../../assets/images/projects/ragkit-sources.webp)

### 3. You keep the conversation going

"And how much is the Plus plan?" is enough: ragkit remembers the previous question.

![A conversation with ragkit: after a question about the Pro plan, the short question "And how much is the Plus plan?" gets the right price.](../../../assets/images/projects/ragkit-question-de-suite.webp)

### 4. Off topic, it declines instead of inventing

If no document covers the subject, it says so, without even calling the AI model.

![An off-topic question about the capital of Australia: ragkit replies that it could not find the information in the documents.](../../../assets/images/projects/ragkit-refus.webp)

### 5. You add your own files

Text, PDF, Word, Excel or CSV: add the file, then ask about it right away.

![A delivery file has just been added: ragkit answers that orders in Cotonou arrive within 24 to 48 hours and cites that file.](../../../assets/images/projects/ragkit-fichier.webp)

### 6. On your phone too

<figure class="figure-phones">

![The ragkit home screen on a phone, with suggested questions.](../../../assets/images/projects/ragkit-telephone-accueil.webp)

![A ragkit answer on a phone: four steps to fix a thermostat error, with a reference to the source.](../../../assets/images/projects/ragkit-telephone-reponse.webp)

</figure>

## What I built

- **Hybrid search**: by meaning and by keywords, in a single search.
- **A separate space for each client**: one client's documents are never used to answer another.
- **Swappable parts**: the AI provider and the database can change without rewriting everything.
- **Two ways to use it**: as a Python module, or through an HTTP API from an existing website or application.
- **A demo page** in plain HTML and JavaScript, with no library.

## How it works

1. **Preparation**: your documents are split into passages, then stored in a database that can search by meaning.
2. **Search**: for each question, ragkit selects the closest passages.
3. **Decision**: if nothing is relevant enough, it declines; otherwise it passes them to the AI model.
4. **Answer**: the model writes from those passages, with references to the sources.

## Result

- **About 300 automated tests** protect the toolkit as it evolves.
- **Search measured on 80 questions** about fictional documents: for every question that has an answer, the right document is among the selected passages. This measures the search only, not the written answers.

## Who it is for

A shop or support team that keeps answering the same questions, a team searching its own documentation, or an application you want to add an assistant to.

## Stack

Python, FastAPI, sentence-transformers, ChromaDB, Qdrant, PostgreSQL with pgvector, Groq and OpenAI-compatible APIs, JavaScript.

## Status

In progress: the demo works locally and will go online later. No client uses it yet.
