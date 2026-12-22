---
title: "Wassa: WhatsApp AI assistant with human approval"
description: "Wassa, AI assistant MVP for shop owners: it drafts the WhatsApp reply, the owner approves, edits or rejects in one tap. Voice, catalogue, automatic mode."
date: 2026-12-15
tags: ["WhatsApp AI assistant", "WhatsApp chatbot", "human approval", "RAG", "assistant for shop owners"]
language: en
translationKey: wassa
status: mvp
pillar: ai
stack: ["Python", "Django", "RAG", "LLM", "WhatsApp Cloud API"]
image: ../../../assets/images/projects/wassa.svg
imageAlt: "Dark schematic of an AI assistant with human approval: a chat with a drafted answer and three buttons (approve, edit, reject) leading to the owner, who sends it on WhatsApp. Illustration."
featured: false
draft: false
---

![Dark schematic of an AI assistant with human approval: a chat with a drafted answer and three buttons (approve, edit, reject) leading to the owner, who sends it on WhatsApp. Illustration.](../../../assets/images/projects/wassa.svg)

## The problem

An AI assistant that answers customers can get things wrong. Most tools reply on their own and only hand over to a person when in doubt. A shop owner wants to keep control of what goes out in their name.

## What I built

An MVP (December 2026), built with Python and Django and tested in real conditions on WhatsApp. Wassa reads the customer's message, drafts an answer from the company's data (RAG with a language model), and the owner decides:

- **Approve, edit or reject** each reply in one tap.
- **Automatic mode or pause**, when the owner prefers to let it run or stop everything.
- **Voice input and read-aloud**, to answer without typing.
- **Catalogue, prices and shop terms** used to answer customers.
- **Reply after a few minutes**: the shop owner keeps WhatsApp Business; if they do not answer, Wassa replies with the shop's information, then steps back as soon as they take over.
- **Style learning**: Wassa gradually learns to answer like the shop owner.

## Where it can plug in

WhatsApp first, through the WhatsApp Cloud API. Wassa can also be embedded in a website as a widget, and other channels, such as Telegram or Meta's other platforms, can be added. While building it, I also wrote a reusable chatbot integration script for a shop, a school or a restaurant.

## Data

I do not store any customer data without their consent.

## Who it is for

Shop owners and small businesses in Benin and West Africa who receive their customers on WhatsApp and want to answer faster without losing control.

## Stack

Python, Django, RAG, LLM, WhatsApp Cloud API.

## Status

MVP, tested on WhatsApp. No public deployment yet.

## Link

No public demo for now.
