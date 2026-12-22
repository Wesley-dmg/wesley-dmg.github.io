---
title: "AI agent, chatbot or automation: which one do you need?"
description: "The differences in plain words, a four-question test, small-business examples, and the costs and risks of each option, including WhatsApp rules."
date: 2026-12-19
updated: 2026-12-19
tags: ["ai-agents", "chatbot", "automation", "whatsapp", "small-business"]
language: en
translationKey: ai-agent-vs-chatbot-vs-automation
category: ia-automatisation
image: ../../../assets/images/blog/agent-chatbot-automation/cover.png
imageAlt: "Diagram of four levels of autonomy: fixed-step automation, automation with one LLM step, chatbot, AI agent"
draft: false
---

**An automation follows steps you wrote. A chatbot talks with a person. An AI agent receives a goal and chooses the steps and tools itself to reach it.** For most small businesses the right answer starts with a simple automation, and adds AI only where free text must be understood.

<figure class="figure-wide">

![Diagram of rising autonomy: fixed-step automation, automation with one language-model step, a chatbot that converses, and an AI agent that chooses its own steps and tools.](../../../assets/images/blog/agent-chatbot-automation/diagram.png)

<figcaption>The further right, the more the system decides alone, and the more controls it needs.</figcaption>

</figure>

## What is an AI agent?

Anthropic distinguishes two families of systems built with language models ([Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)):

- **workflows**, where the model and the tools follow a path defined by code;
- **agents**, where the model directs its own process and its use of tools.

An agent can therefore look up an order, notice a delay, check stock and prepare a reply without that sequence being written in advance. That freedom is both its strength and its risk.

## The three options side by side

| | Automation | Chatbot | AI agent |
|---|---|---|---|
| Who decides the steps | You, in advance | The script or the model, within the conversation | The model |
| Starting point | An event or a time | A message | A goal |
| Result | Always the same for the same input | A reply | One or more actions |
| Cost per run | Very low | Low to medium | Higher, variable |
| Main risk | Stops working if the data changes | Answers off-topic or invents | Takes a wrong action |
| Checking | Easy | Reading conversations | Tracing each action |

The families combine: a chatbot can use an LLM, trigger an automation, or be the front door of an agent.

## Four questions to choose

1. **Can you write the steps on a sheet of paper?** If yes, automate. No agent needed.
2. **Must a person ask questions in their own words?** If yes, you need a conversation interface (a chatbot).
3. **Do the steps change from case to case in ways you cannot predict?** That is the only case that justifies an agent.
4. **What happens when it makes a mistake?** If the error is costly or cannot be undone, a human approves, whatever the solution.

Anthropic's advice points the same way: look for the simplest solution and add complexity only when needed, because agentic systems often trade response time and money for better results.

<figure class="figure-wide">

![Four numbered questions with their answers: steps you can write on paper lead to automation; questions in a person’s own words lead to a chatbot; unpredictable steps are the only case for an agent; a costly or irreversible mistake means a human approves](../../../assets/images/blog/agent-chatbot-automation/01-four-questions-en.svg)

<figcaption>The four questions of the article, as a checklist.</figcaption>

</figure>

## Concrete examples

| Need | Solution | Why |
|---|---|---|
| Send the sales summary every evening | Automation | Fixed steps, no language to understand |
| Answer "Are you open on Sunday?" | Simple menu-based chatbot | Few, known questions |
| Answer product questions from a catalogue | Chatbot with an LLM and document search (RAG) | Endless phrasings, one reliable source |
| Read invoices in different formats | Automation with one LLM step | Fixed path, variable reading |
| Handle a complaint: check order, payment, stock, propose a solution | Agent, with human approval | The path depends on the case |

On RAG, see the article on searching your own company data.

<figure class="figure-wide">

![Five needs matched to a solution: sales summary, automation; opening hours question, menu chatbot; catalogue questions, chatbot with an LLM and document search; invoices in different formats, automation with one LLM step; a complaint, an agent with human approval](../../../assets/images/blog/agent-chatbot-automation/02-examples-en.svg)

<figcaption>Five typical needs and the simplest solution that fits each.</figcaption>

</figure>

## What about WhatsApp?

Two points of the [WhatsApp Business messaging policy](https://whatsappbusiness.com/policy/) (the French version we read was updated on 23 September 2026) concern any project:

- outside the 24-hour service window, only approved message templates can be sent;
- an automation must offer a clear way to reach a human.

In addition, the [platform terms](https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform) close access to "AI providers" whose AI is the main service offered, with exceptions depending on the country; this restriction took effect on 15 January 2026 according to press coverage, and it is disputed in the European Union. An assistant that serves the customers of *your* business is not a general-purpose assistant, but have your case checked before building anything.

## How much does it cost?

Count four items: development, subscription or hosting, model calls, and maintenance. An agent uses more calls than a single answer, because it rereads its context at each step. Always ask a provider for a **spending cap** and an action log. For a detailed breakdown, see the article on what an AI assistant costs.

## How do you start without mistakes?

1. Choose one process and measure how long it takes today.
2. Automate the fixed steps.
3. Add the LLM where something must be read or written.
4. Consider an agent only if some cases keep escaping the rules.

<figure class="figure-wide">

![Four numbered steps: choose one process and time it, automate the fixed steps, add a language model where something must be read or written, consider an agent only if cases keep escaping the rules](../../../assets/images/blog/agent-chatbot-automation/03-start-steps-en.svg)

<figcaption>Start simple and add complexity only when needed.</figcaption>

</figure>

## FAQ

### Are ChatGPT or Claude agents?
They are conversation assistants that can act as agents when given tools and a goal to pursue over several steps.

### Can an AI agent work unsupervised?
Technically yes, on low-risk tasks. For a message to a customer, a payment or a deletion, plan an approval step.

### Is classic automation obsolete?
No. It remains more predictable and cheaper wherever the rules are clear.

### Can a chatbot answer in local languages?
It depends on the model and the language, and quality varies a lot. Test with real sentences from your customers before promising it.

## Torn between the three?

Describe your process through the [contact page](../../contact/): I will tell you which one is enough, including when the answer is "a simple script".

## Sources

*All pages below accessed 19 December 2026. WhatsApp terms change: reread the official text (the English version prevails) before building on it.*

- [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), Anthropic.
- [WhatsApp Business messaging policy](https://whatsappbusiness.com/policy/), WhatsApp (Meta).
- [Meta Terms for WhatsApp Business Platform](https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform), Meta.
- [WhatsApp changes its terms to bar general-purpose chatbots](https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/), TechCrunch, 18 October 2025 (press coverage of the AI-provider rule).
