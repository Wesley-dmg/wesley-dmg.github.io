---
title: "Wassa: an AI assistant with human approval"
description: "Wassa, an MVP AI assistant that answers from a company’s own data while the owner approves, edits or rejects each answer. First channel: WhatsApp."
date: 2026-12-15
tags: []
language: en
translationKey: wassa
status: mvp
pillar: ai
stack: ["Python", "Django", "RAG", "LLM", "WhatsApp Cloud API"]
image: ../../../assets/images/projects/wassa.svg
imageAlt: "Dark schematic of an AI assistant with human approval: a chat with a drafted answer and three buttons (approve, edit, reject) leading to the owner, who sends it on WhatsApp. Placeholder illustration."
featured: false
draft: true
---

<!-- REMPLACER : capture réelle du projet (ou schéma validé par Wesley) à la place de cette illustration de remplacement ; mettre à jour `image` et `imageAlt` dans le frontmatter. -->
![Dark schematic of an AI assistant with human approval: a chat with a drafted answer and three buttons (approve, edit, reject) leading to the owner, who sends it on WhatsApp. Placeholder illustration.](../../../assets/images/projects/wassa.svg)

## The problem

An AI assistant that answers customers can say something wrong. Wassa keeps a human in control: no answer leaves without the owner’s approval, unless the owner chooses automatic mode.

## What Wesley built

An MVP (December 2026), declared by Wesley, that answers from the company’s own data (RAG with an LLM). The owner approves, edits or rejects each answer in one gesture, or switches to automatic mode or pause. Voice input and read-aloud are included. It ships first on WhatsApp (WhatsApp Cloud API). Built with Python and Django. In Wesley’s own words (LinkedIn posts): the shopkeeper keeps WhatsApp Business; if they do not reply after a few minutes, Wassa answers with the shop’s information (catalogue, prices, conditions), gradually learns to answer in their style, and steps back as soon as they take over again. Wesley also wrote a reusable chatbot integration script (shop, school, restaurant) while building it.

## Stack

Python, Django, RAG, LLM, WhatsApp Cloud API.

## Status

MVP.

## Link

No code or demo link.

## Still missing before publication

[TO COMPLETE BY WESLEY : where the code is (it is not in the 18 exported repositories); screenshots or a short video; real usage (pilot client, number of conversations) if any; confirm that the Upwork RAG offer is based on this product. No result is declared: an MVP without a measure must not get one.]
