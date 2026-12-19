---
title: "Automate office tasks with Python and an LLM: 5 examples"
description: "Invoices, message triage, meeting notes, reminders, weekly reports: what to automate, who does what (Python, LLM, human), with code and a cost estimate."
date: 2026-12-19
updated: 2026-12-19
tags: ["automation", "python", "llm", "claude-api", "small-business"]
language: en
translationKey: office-tasks-python-llm
image: ../../../assets/images/blog/office-tasks-python-llm/cover.png
imageAlt: "Diagram: a document is read by the language model, checked by Python, then approved by a person"
draft: true
---

**Good candidates are frequent, repetitive tasks that are easy to check: entering invoices, sorting messages, writing meeting notes, preparing payment reminders and producing the weekly report.** The rule that avoids most disappointments: Python does the calculations and the sending, the large language model (LLM) only reads and drafts, and a person approves anything that commits the business.

<!-- REMPLACER : replace this diagram with a screenshot of a real automation (fictional data). -->
<figure class="figure-wide">

![Diagram of the split of roles: the language model reads the document, Python checks the totals and writes the file, and a person approves whatever commits the business.](../../../assets/images/blog/office-tasks-python-llm/diagram.png)

<figcaption>The split that avoids most disappointments: the model reads, Python checks, the human approves.</figcaption>

</figure>

## How do you know a task is worth automating?

Do this calculation before any development:

> time per occurrence × occurrences per month = hours at stake

Subtract the checking time. A 3-minute task done 300 times a month is 15 hours; if reviewing takes 1 minute, you win back 10. Then compare with the cost of development and maintenance.

## 1. Enter invoices and receipts

- **Before:** retyping supplier, date and amounts into a spreadsheet.
- **The LLM** reads the PDF or photo and returns structured fields.
- **Python** checks (net + tax = gross), detects duplicates and writes the file.
- **The human** reviews the flagged lines.

An example with the Claude API:

```python
# pip install anthropic pydantic
import base64
from pathlib import Path

import anthropic
from pydantic import BaseModel


class Invoice(BaseModel):
    supplier: str
    number: str
    date: str
    total_net: float
    tax: float
    total_gross: float
    currency: str


client = anthropic.Anthropic()  # reads the ANTHROPIC_API_KEY variable
pdf = base64.standard_b64encode(Path("invoice.pdf").read_bytes()).decode()

response = client.messages.parse(
    model="claude-haiku-5-5",
    max_tokens=1000,
    messages=[{
        "role": "user",
        "content": [
            {"type": "document",
             "source": {"type": "base64", "media_type": "application/pdf", "data": pdf}},
            {"type": "text", "text": "Extract the fields of this invoice. Date as YYYY-MM-DD."},
        ],
    }],
    output_format=Invoice,
)

inv = response.parsed_output
if inv is None:
    print("Could not read it: enter manually")
elif abs(inv.total_net + inv.tax - inv.total_gross) > 1:
    print("To check: the totals do not add up", inv)
else:
    print(inv)
```

The totals check does not prove the reading is right, but it catches part of the errors. The code's syntax was checked; it has not been run against the real API yet.

**Order of magnitude of the AI cost** (assumption: 3,000 input tokens and 300 output tokens per invoice, 500 invoices a month, [Claude Haiku 5.5 pricing](https://platform.claude.com/docs/en/about-claude/pricing) of $0.10 and $0.50 per million tokens): about **$0.23 a month**. The real cost is in development and review, not in the calls. Measure your own tokens: a multi-page document uses more. To get a key and make a first call, see [Claude API with Python](../claude-api-python/).

## 2. Sort messages and prepare replies

The model classifies each request (quote, complaint, information) and drafts a reply from your standard answers. It sends nothing: a person reads and sends. Start with classification alone, and add drafts only if it is accurate.

## 3. Turn notes into meeting minutes

From notes or a transcript, the model produces decisions, actions, owners and deadlines. Ask it to write "not specified" instead of guessing an owner or a date. Tell participants if the meeting is recorded.

## 4. Prepare overdue-payment reminders

Here AI is almost optional. Python reads the invoice table, finds late payments and fills a message template. The LLM can adjust the tone to how late the payment is. **Never let it calculate or copy an amount:** inject the figures from code, and approve before sending. In a school, the same mechanism serves tuition reminders, with particular care for tone and confidentiality.

## 5. Produce the weekly report

Python calculates the figures from your till or software export: sales, best sellers, stock-outs. The model writes three sentences of commentary from those figures only. If the commentary is wrong, the table is still right.

## Python alone or Python + LLM?

| Need | Tool |
|---|---|
| The data is already in columns | Python alone |
| A fixed rule applies | Python alone |
| You must read free text or varied documents | LLM, then checks in Python |
| You must decide on a payment, a sanction, a hire | A human |

See also: [AI agent, chatbot or automation?](../ai-agent-vs-chatbot-vs-automation/)

## What about personal data?

Sending a document to an API means passing it to a provider. Before starting: send only what is necessary, read the provider's retention terms, inform the people concerned, and check your obligations (the APDP in Benin, the GDPR for a business or customers in Europe). Avoid health or pupil data in a first project.

## Which one should you start with?

Pick **one** task. Keep the old method running in parallel for two weeks, note the errors, then decide.

[TO COMPLETE BY WESLEY: one automation actually built (task, time before and after, an error met), a screenshot, and the result of the script on a fictional invoice.]

## FAQ

### Do you need to know how to code?
For simple cases, no-code tools exist. A custom script becomes useful when you need precise checks, your own files or your own software.

### Can the AI get an amount wrong?
Yes. That is why code checks and human approval are part of the solution.

### What about an unstable internet connection?
The API call needs internet. Plan a queue: documents are saved locally and processed when the network returns.

### Does this replace an employee?
The realistic goal is to remove retyping, not judgement.

## Is a task taking too much of your time?

Describe it in a few lines, with an example free of sensitive data, through the [contact page](../../contact/): I will tell you whether it is worth automating, including when the answer is "not yet".

## Sources

*All pages below accessed 19 December 2026. The cost calculation uses the price shown on that date; prices change often.*

- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), Claude documentation, Anthropic.
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs), Claude documentation, Anthropic.
- [PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support), Claude documentation, Anthropic.
