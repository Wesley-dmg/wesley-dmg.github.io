---
title: "Claude API with Python: key, cost and first call"
description: "Get a Claude API key, make your first request in Python, estimate the monthly cost and handle errors and truncated replies that basic tutorials skip."
date: 2026-12-15
updated: 2026-12-19
tags: ["claude-api", "python", "anthropic", "llm", "api-pricing"]
language: en
translationKey: claude-api-python
category: ia-automatisation
image: ../../../assets/images/blog/claude-api-python/cover.webp
imageAlt: "Flat illustration: a desktop computer linked by a cable to a cloud holding a padlock and a key"
draft: false
---

**To use the Claude API from Python: create a key on [platform.claude.com](https://platform.claude.com), buy credits (minimum $5, there is no free tier), run `pip install anthropic`, and call `client.messages.create()`.** With Claude Sonnet 5.5, a request of 1,000 input tokens and 500 output tokens costs $0.007.

*Prices and model names checked on 19 December 2026. Recheck the [official pricing page](https://platform.claude.com/docs/en/about-claude/pricing) before relying on them.*

## How much does the Claude API cost?

You pay per token, input and output separately. A token is a fragment of a word.

| Model | API ID | Input / 1M tokens | Output / 1M tokens | Cost of 1,000 in + 500 out |
|---|---|---|---|---|
| Haiku 5.5 (prompts up to 100K) | `claude-haiku-5-5` | $0.10 | $0.50 | $0.00035 |
| Sonnet 5.5 | `claude-sonnet-5-5` | $2 | $10 | $0.007 |
| Opus 5.5 | `claude-opus-5-5` | $4 | $20 | $0.014 |
| Fable 5.2 | `claude-fable-5-2` | $8 | $40 | $0.028 |

Haiku 5.5 costs $0.50 and $2.50 per million once a prompt exceeds 100K tokens. Source: [official pricing](https://platform.claude.com/docs/en/about-claude/pricing).

Two ways to pay less:

- **Batch API:** 50% off for work that can wait. Most batches finish within an hour, with a 24-hour limit ([batch docs](https://platform.claude.com/docs/en/build-with-claude/batch-processing)).
- **Prompt caching:** when many requests share a long beginning, reading it from cache costs a small fraction of the input price. Writing to the cache costs more than normal input, so it pays off only with reuse.

**Start with the cheapest model that passes your tests**, not the largest.

<figure class="figure-wide">

![Bar chart comparing the cost of one request of 1,000 input and 500 output tokens on Haiku 5.5, Sonnet 5.5, Opus 5.5 and Fable 5.2, from $0.00035 to $0.028](../../../assets/images/blog/claude-api-python/price-chart-en.svg)

<figcaption>Same request, four models: the gap is almost a factor of 80.</figcaption>

</figure>

## How do I get an API key?

1. Create an account on [platform.claude.com](https://platform.claude.com). The API is billed separately from a Claude chat subscription.
2. Add credits on the Billing page.
3. Create a key and store it in an environment variable named `ANTHROPIC_API_KEY`. Never commit it to Git.

```powershell
$env:ANTHROPIC_API_KEY = "your-key"
```

```bash
export ANTHROPIC_API_KEY="your-key"
```

Anthropic publishes a [list of supported countries](https://www.anthropic.com/supported-countries); Benin is on it.

<figure class="figure-wide">

![Photo of an open laptop showing a code editor on a wooden desk, next to a spiral notebook and a blue pen](../../../assets/images/blog/claude-api-python/01-poste-de-travail.webp)

<figcaption>An ordinary workstation is enough: a laptop, an editor, and the key stored in an environment variable. <em>Photo: Lukas Blazek, Pexels.</em></figcaption>

</figure>

## How do I make my first call?

Python 3.10 or later is required.

```bash
pip install anthropic
```

```python
import anthropic

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY

message = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=1000,
    system="You answer in two sentences.",
    messages=[{"role": "user", "content": "What is an API?"}],
)

for block in message.content:
    if block.type == "text":
        print(block.text)

print(message.stop_reason, message.usage.input_tokens, message.usage.output_tokens)
```

## How do I read the response correctly?

- **`content` is a list of blocks.** Do not assume `content[0]` is text; loop and check `block.type`.
- **`stop_reason`** should be `end_turn` here. `max_tokens` means the answer was cut off. `refusal` means the model declined.
- **`usage`** is what you are billed for. Log it from day one.

The API keeps no conversation memory for you: to continue a chat, send the previous messages again. Long conversations therefore cost more with each turn.

## What does a real month look like?

Multiply before you build. Example assumption: 3,000 requests a month, 1,500 input and 400 output tokens each, on Sonnet 5.5.

| Item | Calculation | Cost |
|---|---|---|
| Input | 4.5M tokens × $2 | $9 |
| Output | 1.2M tokens × $10 | $12 |
| **Total** | before caching or batching | **$21 a month** |

<figure class="figure-wide">

![Calculation of a month on Sonnet 5.5: 3,000 requests of 1,500 input and 400 output tokens give 4.5 million input tokens at $2 per million, $9, and 1.2 million output tokens at $10 per million, $12, for $21 a month before caching or batching](../../../assets/images/blog/claude-api-python/02-monthly-bill-en.svg)

<figcaption>The monthly bill, step by step: volume times price per million tokens.</figcaption>

</figure>

```python
def cost_usd(usage, price_in=2.0, price_out=10.0):
    """Sonnet 5.5 prices per million tokens; cached tokens are billed differently."""
    return (usage.input_tokens * price_in + usage.output_tokens * price_out) / 1_000_000
```

## How do I stream the answer as it is written?

```python
with client.messages.stream(
    model="claude-sonnet-5-5",
    max_tokens=1000,
    messages=[{"role": "user", "content": "Explain HTTP to a shop owner."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
    final = stream.get_final_message()
```

## How do I get JSON I can trust?

Do not ask for "JSON only" and hope. Use [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) with a Pydantic model:

```python
from pydantic import BaseModel

class Lead(BaseModel):
    name: str
    email: str
    wants_quote: bool

result = client.messages.parse(
    model="claude-haiku-5-5",
    max_tokens=500,
    messages=[{"role": "user", "content": "Hi, I am Ada (ada@example.com), can you quote a stock app?"}],
    output_format=Lead,
)
print(result.parsed_output)
```

The structure is guaranteed by the schema when the response completes normally. The *values* can still be wrong, so validate what matters.

## Which errors should I expect?

| Code | Meaning | What to do |
|---|---|---|
| 401 | Bad or missing key | Check the environment variable |
| 402 | Billing problem | Check credits and payment |
| 429 | Rate limit or spend cap | Wait; a spend-cap 429 has no `retry-after` and keeps failing |
| 529 | API overloaded | Retry later |

The SDK already retries connection errors, timeouts, 408, 409, 429 and 5xx errors twice ([Python SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/python)). Do not stack your own retry loop on top without thinking about it.

```python
client = anthropic.Anthropic(timeout=60.0, max_retries=3)

try:
    message = client.messages.create(
        model="claude-sonnet-5-5",
        max_tokens=1000,
        messages=[{"role": "user", "content": "Hello"}],
    )
except anthropic.RateLimitError:
    print("Rate limited: queue the job and try later.")
except anthropic.APIConnectionError:
    print("Network problem: keep the input, do not lose it.")
except anthropic.APIStatusError as error:
    print("API error", error.status_code, error.message)
```

The default timeout is 10 minutes, which is far too long for a web request. For slow work, use a [background queue](../django-celery-ai-background-jobs/).

<figure class="figure-wide">

![Two columns: what the SDK already retries twice (connection errors, timeouts, 408, 409, 429 and 5xx errors) and what you still decide (the timeout, max_retries, whether to add your own retry loop)](../../../assets/images/blog/claude-api-python/03-sdk-retries-en.svg)

<figcaption>Do not stack your own retry loop on top of the SDK without thinking about it.</figcaption>

</figure>

<figure>

![Decision flow for an API error: 401 and 402 stop and need a human, 429 and 529 are retried with a delay, a connection error keeps the input and retries](../../../assets/images/blog/claude-api-python/error-handling-en.svg)

<figcaption>Retry what is temporary. Stop and alert on what will fail the same way again.</figcaption>

</figure>

## What should I check before shipping?

- Keys only on the server, never in browser or mobile code.
- A spend limit and an alert.
- A per-user rate limit in your application.
- Send only the data the task needs, and read the [data retention rules](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention).
- A small set of real test cases to run whenever you change model or prompt.

<figure class="figure-wide">

![Diagram: the browser or mobile app sends a request without a key to your server; the server, which keeps the key in the ANTHROPIC_API_KEY variable, calls the Claude API with the key](../../../assets/images/blog/claude-api-python/05-cle-cote-serveur-en.svg)

<figcaption>The browser and the mobile app talk to your server; only the server talks to the Claude API, with the key.</figcaption>

</figure>

<figure class="figure-wide">

![Checklist of five points before shipping: keys only on the server, a spend limit and an alert, a per-user rate limit, only the data the task needs, a small set of real test cases](../../../assets/images/blog/claude-api-python/04-before-shipping-en.svg)

<figcaption>Five checks before going live.</figcaption>

</figure>

To see these pieces inside a real project, read [how to add AI to an existing Django app](../add-ai-to-existing-django-app/).

## How was the code checked?

The snippets were checked for Python syntax only. **They have not been run with a real key**, and no output or token count in this article comes from a real call. The prices, model names and error behaviour come from the official documentation linked in the sources, read on 15 December 2026.

## FAQ

### Is the Claude API free?
No. Self-serve accounts have no free tier or free credits; the minimum purchase is $5.

### Is a Claude Pro subscription enough to use the API?
No. API usage is billed separately, by tokens.

### Which model should I start with?
Haiku 5.5 for classification and extraction, Sonnet 5.5 for general tasks. Test on your own examples before moving up.

### Is Anthropic's API compatible with Django or FastAPI?
Yes. It is a normal Python library; call it from a service function or a background task.

## Want it integrated into your product?

I offer to add Claude features to existing Python and Django applications. [Get in touch](../../contact/) with what you want the model to do and a rough monthly volume, and I will help you size it.

## Sources

- Anthropic, [Get started](https://platform.claude.com/docs/en/get-started), accessed 15 December 2026.
- Anthropic, [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview), accessed 15 December 2026.
- Anthropic, [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), accessed 19 December 2026.
- Anthropic, [Errors](https://platform.claude.com/docs/en/api/errors) and [Rate limits](https://platform.claude.com/docs/en/api/rate-limits), accessed 15 December 2026.
- Anthropic, [Python SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/python), accessed 15 December 2026.
- Anthropic, [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs), accessed 15 December 2026.
