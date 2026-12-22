---
title: "WhatsApp AI Assistant for Small Business: Who Approves?"
description: "What a WhatsApp AI assistant can do for a small business, what it should never decide alone, Meta's rules and pricing, and how to set up human approval."
date: 2026-12-15
updated: 2026-12-19
tags: ["whatsapp-business", "ai-assistant", "human-in-the-loop", "small-business", "chatbot"]
language: en
translationKey: assistant-ia-whatsapp-pme
category: ia-automatisation
image: ../../../assets/images/blog/assistant-ia-whatsapp-pme/cover.webp
imageAlt: "Abstract illustration: a customer message bubble, an amber-outlined reply prepared by the assistant with an approval tick, and a further bubble"
draft: false
---

**A WhatsApp AI assistant can answer repetitive questions, look things up in your documents, qualify a request and draft a reply. It should not, on its own, quote an unverified price, grant a discount, promise a delivery date or change an order.** The workable rule is simple: the AI prepares, a person approves anything that commits the business.

*Rules and prices come from Meta's official pages (listed at the end). They change, so reread them before any project.*

## What is a WhatsApp AI assistant, exactly?

Four different things get mixed up:

| Option | What it does | Main limit |
|---|---|---|
| WhatsApp Business app auto-replies | Greeting, away message, quick replies | Does not understand the question |
| Menu chatbot | Guides the customer with buttons | Breaks as soon as the customer leaves the script |
| Meta's own AI agent | Answers with AI inside Meta's ecosystem | You depend on what Meta lets you configure |
| Custom assistant on the WhatsApp Business Platform | Answers from your data and acts in your tools, under your rules | Needs development and follow-up |

If customers ask your opening hours ten times a day, the free app tools are enough. Custom work pays off when the answer depends on **your** data (stock, prices, customer file) or when something must be done (create a quote, book an appointment).

## What can an AI assistant do for a small business?

- **Answer from your documents**: catalogue, prices, terms, procedures. If it cannot find the information it must say so and hand over.
- **Qualify a request**: which product, how many, which city, what deadline.
- **Draft**: a quote, an appointment confirmation, a reply to a complaint.
- **Sort**: separate a simple question, an order and an urgent problem.
- **Summarise** a long conversation for the person taking over.

## What should it never do alone?

A language model can be wrong with total confidence. Ask what a mistake costs:

| Action | Risk if the AI is wrong | Suggested rule |
|---|---|---|
| Give opening hours or address | Low | Send automatically |
| State a catalogue price | Medium | Automatic only if the price comes from your database, never from the model's "memory" |
| Promise a delivery date | High | Human approval |
| Grant a discount or refund | High | Human approval |
| Change or cancel an order | High | Human approval |
| Complaint, health issue, dispute | Very high | Hand straight to a person |

<figure class="figure-wide">

![Three columns: what can be sent automatically (opening hours, address, a catalogue price from your database), what needs human approval (delivery date, discount or refund, changing an order) and what goes straight to a person (complaint, health issue, dispute)](../../../assets/images/blog/assistant-ia-whatsapp-pme/01-three-lanes-en.svg)

<figcaption>The rule of the table above, in three lanes.</figcaption>

</figure>

## How do you set up human approval?

Approval only works if it is fast. Otherwise the team drops it.

<figure class="figure-wide">

![Flow diagram: a customer message is classified; simple sourced questions get an automatic reply, requests that commit the business become a draft with sources shown to a person who sends, corrects or takes over, with a holding message if nobody answers in time](../../../assets/images/blog/assistant-ia-whatsapp-pme/approval-flow-en.svg)

<figcaption>The path of a message: a direct reply when it is safe, a draft approved by a person when it commits you.</figcaption>

</figure>

1. **The customer writes.** The assistant classifies the request.
2. **Simple, sourced question**: it replies, and the conversation stays reviewable.
3. **Request that commits the business**: it writes a draft and holds it. A person sees the question, the draft **and the sources used**, then chooses: send, correct, or take over.
4. **Team silence**: after a deadline you set, the customer gets an honest message ("A person will reply before 4 pm").
5. **Every correction is logged.** Those corrections show what your documents are missing.

Also build a master switch to stop automatic replies, and an action log.

A good way to start is **full draft mode**: for the first weeks, nothing goes out without approval. Then automate only the categories where drafts are almost always accepted unchanged.

## How does this work in my assistant, Wassa?

Wassa is an AI assistant with human approval, at MVP stage (December 2026). It answers from the company's data; the owner approves, edits or refuses a reply in one gesture, or switches to automatic mode or pause; it supports voice input and reading replies aloud; it was first designed for WhatsApp.

## Which WhatsApp rules apply?

- **Opt-in**: you may contact someone only if they gave you their number (or username) and agreed to receive your messages.
- **24-hour window**: a customer message or call opens a 24-hour window, renewed by each new message. Inside it you can reply freely; once it closes, only approved message templates are allowed.
- **Access to a human**: automation is allowed as long as people have a clear way to reach a person (hand-off in the chat, phone, email, visit, form).
- **No general-purpose assistants**: the platform terms (section 4.7) bar AI providers from using it to distribute a general-purpose assistant when that is the main function. An assistant serving **your** business is a different case, to check against the current text.
- **Banned or restricted sectors**: weapons, tobacco, alcohol, health, gambling and others are prohibited or restricted.

<figure class="figure-wide">

![Diagram: a customer message or call opens a 24-hour window, renewed by each new message, during which you reply freely; once it closes, only approved message templates are allowed; opt-in is required before any contact](../../../assets/images/blog/assistant-ia-whatsapp-pme/02-window-24h-en.svg)

<figcaption>WhatsApp’s 24-hour rule in one picture. Check Meta’s current text before any project.</figcaption>

</figure>

## How much do messages cost?

Since 1 July 2025 Meta bills the platform **per delivered message**, by category and recipient country. Messages the customer sends to the business are free. Service messages (replies inside the 24-hour window) were free until 30 September 2026; since 1 October 2026 each business phone number gets 1,000 free service messages a month, and the next one is charged. The allowance does not roll over.

Benin has no row of its own: it falls under the "Rest of Africa" region. Check the [official rate card](https://developers.facebook.com/docs/whatsapp/pricing) for current prices.

On top come AI model usage, hosting and maintenance. See [how much an AI assistant or custom software costs](../prix-assistant-ia-logiciel-sur-mesure/).

## What about your customers' data?

Conversations contain names, phone numbers, sometimes addresses. At a minimum:

- tell the customer they are talking to an automated assistant;
- collect only what the request needs;
- set a retention period;
- know which AI provider receives the messages, and under what terms;
- check your local data-protection duties (in Benin, the Digital Code, with the [APDP](https://apdp.bj/) as regulator; in the EU, the GDPR).

## Where should you start?

1. Reread 50 to 100 recent conversations and sort the questions.
2. Pick the three most frequent and least risky.
3. Clean up the documents that answer them.
4. Launch in draft mode.
5. Measure: share of drafts sent unchanged, response time, requests handed over.

<figure class="figure-wide">

![Five numbered steps: reread recent conversations, pick the three most frequent and least risky questions, clean up the documents, launch in draft mode, then measure drafts sent unchanged, response time and requests handed over](../../../assets/images/blog/assistant-ia-whatsapp-pme/03-start-steps-en.svg)

<figcaption>A cautious start in five steps.</figcaption>

</figure>

## FAQ

### Can I build a WhatsApp AI assistant for free?
The WhatsApp Business app includes simple auto-replies at no cost. An assistant that reads your data and acts in your tools has development, hosting and model costs.

### Does the assistant replace a salesperson or a front desk?
No. It takes the repetition and the preparation. Sensitive cases, negotiation and complaints stay human.

### Do I need a new phone number?
Not necessarily. It depends on how you connect to the WhatsApp Business Platform and how the number is used today. Check it at the start of the project.

### Can the AI answer in French and local languages?
Large models handle French well. For Fon, Yoruba or other languages, test on your own messages before promising anything.

### What if the assistant does not know?
It must say so and hand over. An assistant that makes things up is worse than a holding message.

## Want to try it on your business?

I build assistants that answer from company data, with human approval. See the [services page](../../services/) or [get in touch](../../contact/).

## Sources

Accessed 15 December 2026 unless noted.

- WhatsApp Business (Meta), [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/fr/policy/) (French-language page), updated 23 September 2026.
- Meta, [WhatsApp Business Platform terms](https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform), updated 23 September 2026.
- Meta for Developers, [Pricing on the WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/pricing) (per-message billing, 1,000 free service messages per number, "Rest of Africa" region, 24-hour window), accessed 19 December 2026.
- APDP Benin, [regulator's website](https://apdp.bj/).
