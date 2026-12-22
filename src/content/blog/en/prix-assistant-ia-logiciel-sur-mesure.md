---
title: "How Much Does an AI Assistant or Custom Software Cost?"
description: "Why quotes vary, what the bill contains (development, AI usage, messaging, maintenance) and how to get comparable quotes. Worked monthly calculation."
date: 2026-12-15
updated: 2026-12-19
tags: ["pricing", "ai-assistant", "custom-software", "quotes", "llm-cost"]
language: en
translationKey: prix-assistant-ia-logiciel-sur-mesure
category: ia-automatisation
image: ../../../assets/images/blog/prix-assistant-ia-logiciel-sur-mesure/cover.webp
imageAlt: "Abstract illustration: four bars of rising height, the third in amber, on a baseline"
draft: false
---

**There is no single price, but a bill with four lines: development (paid once), usage of services (AI, messaging), hosting and maintenance (paid monthly).** Development depends mostly on the number of features, tools to connect and exceptions to handle. AI usage can be calculated: roughly $1 to $54 a month depending on the model in the example below.

<figure class="figure-wide">

![Four cards: development, paid once; usage of services (AI and messaging), by volume, about $1 to $54 a month in the worked example; hosting, paid monthly; maintenance, paid monthly](../../../assets/images/blog/prix-assistant-ia-logiciel-sur-mesure/01-bill-four-lines-en.svg)

<figcaption>What a quote should contain, line by line.</figcaption>

</figure>

## Why are prices so different?

Articles on the topic are mostly published by vendors, with ranges far apart and usually no calculation method (see the examples at the end). Those figures are neither "wrong" nor "right": they describe different work.

Before comparing two amounts, check that they cover the same thing.

## What pushes the development price up?

| Factor | Cheaper | More expensive |
|---|---|---|
| Features | One precise task | Several functions (sales, stock, accounting) |
| Data | Clean, in one place | Scattered: paper, Excel, WhatsApp |
| Connections | None | Existing software, payments, invoicing |
| Users | One team | Several sites, roles and permissions |
| Conditions | Always online | Must work offline |
| AI requirement | Drafts that get reviewed | Automatic actions to control and test |

## How much does AI usage cost each month?

Models are billed by volume of text, measured in "tokens" (roughly word fragments). Official Claude API rates checked on 19 December 2026, per million tokens:

| Model | Input | Output |
|---|---|---|
| Claude Haiku 5.5 (prompts up to 100,000 tokens) | $0.10 | $0.50 |
| Claude Sonnet 5.5 | $2 | $10 |
| Claude Opus 5.5 | $4 | $20 |

**Worked example** (assumptions to replace with yours): 3,000 answers a month, each with 3,000 input tokens (question plus excerpts of your documents) and 300 output tokens, that is 9 million input tokens and 0.9 million output tokens.

| Model | Calculation | Monthly total |
|---|---|---|
| Haiku 5.5 | 9 × 0.10 + 0.9 × 0.50 | $1.35 |
| Sonnet 5.5 | 9 × 2 + 0.9 × 10 | $27 |
| Opus 5.5 | 9 × 4 + 0.9 × 20 | $54 |

<figure class="figure-wide">

![Horizontal bar chart of monthly AI usage cost for 3,000 answers: Haiku 5.5 about $1.35, Sonnet 5.5 $27, Opus 5.5 $54](../../../assets/images/blog/prix-assistant-ia-logiciel-sur-mesure/ai-cost-en.svg)

<figcaption>Same volume, three models: the model choice weighs more than the number of messages.</figcaption>

</figure>

The real bill will be higher if the model thinks at length before answering (that text counts as output), if conversation history is long, or if the agent makes several round trips per request. The good habit: measure your first hundred requests, then set a spending cap. The [Batch API](https://platform.claude.com/docs/en/about-claude/pricing) gives 50% off work that can wait.

## What about WhatsApp?

On the WhatsApp Business Platform, messages sent by customers are free. Since 1 October 2026 each phone number gets 1,000 free service messages a month; beyond that, and for marketing or utility messages, Meta bills per delivered message by country. See the [official rate card](https://developers.facebook.com/docs/whatsapp/pricing) and our article on the [WhatsApp AI assistant](../assistant-ia-whatsapp-pme/).

## Which costs do people forget?

- **Cleaning the data** before using it.
- **Training** the team and supporting the first weeks.
- **Fixing and evolving**: software in use needs changes.
- **Backups and security.**
- **Exit**: getting your data and code back if you change provider.

## Custom, subscription or nothing?

1. If off-the-shelf software covers most of it, take the subscription. It is almost always cheaper at the start.
2. If you would have to change your whole organisation to fit the tool, or the feature that matters is missing, look at custom work.
3. If the problem is occasional, a well-kept spreadsheet may be enough.

Compare over **three years**: development + 36 × (subscriptions + usage + hosting + maintenance).

<figure class="figure-wide">

![The three-year formula, development plus 36 times the sum of subscriptions, usage, hosting and maintenance, above three options: subscription if off-the-shelf software covers most of the need, custom work if the organisation would have to change or a key feature is missing, a spreadsheet if the problem is occasional](../../../assets/images/blog/prix-assistant-ia-logiciel-sur-mesure/02-three-years-en.svg)

<figcaption>How to choose, and how to compare the options on the same basis.</figcaption>

</figure>

## How do you ask for a comparable quote?

Send the same one-page brief to every provider:

- the problem, with a concrete example;
- who will use the tool and how many times a day;
- current tools and the data available;
- what absolutely must work in version one;
- constraints (internet outages, language, phone or computer);
- what you expect after delivery.

Ask for back: a written scope, what is excluded, lead time, monthly costs, who owns the code and the data, length of warranty.

<figure class="figure-wide">

![Two lists: what to put in a one-page brief (problem, users, current tools and data, version one, constraints, expectations after delivery) and what to ask back (written scope, exclusions, lead time, monthly costs, ownership of code and data, warranty)](../../../assets/images/blog/prix-assistant-ia-logiciel-sur-mesure/03-quote-brief-en.svg)

<figcaption>The same brief for everyone makes the quotes comparable.</figcaption>

</figure>

## FAQ

### Can I get a free AI assistant?
WhatsApp Business's simple auto-replies are free. An assistant connected to your data costs money.

### Is AI expensive to run?
Often less than development and maintenance at small volume, as the calculation above shows. It changes with large volumes or agents that chain many calls.

### Should I pay in instalments?
It is common and healthy: a payment at the start, then at each delivered and tested stage.

### How do I lower the price?
Shrink version one: one task, one typical user, one success measure.

## Let's talk about your project

Describe your need in a few lines and I will tell you what is simple, what is expensive and what can wait. See the [services page](../../services/) or [get in touch](../../contact/).

## Sources

- Anthropic, [Pricing (Claude documentation)](https://platform.claude.com/docs/en/about-claude/pricing): per-million-token rates and 50% Batch discount, accessed 19 December 2026.
- Meta for Developers, [Pricing on the WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/pricing), accessed 19 December 2026.
- Examples of vendor-published ranges, not reused here because no method is given (accessed 15 December 2026; French-language pages): The Intelligence Academy, [cost of an AI agent for SMEs](https://www.the-intelligence-academy.com/blog/cout-agent-ia-pme-budget-roi); Kolonell, [cost of custom software in 2026](https://kolonell.com/fr/blog/combien-coute-logiciel-sur-mesure-2026).
