---
title: "Add an LLM to a Django app"
description: "Integrate a large language model (Claude API) into Django safely: service layer, background jobs, timeouts, cost limits, untrusted output, tests with a fake client. Use when adding AI features to a Django project."
date: 2026-12-19
tags: ["django", "llm", "claude-api"]
language: en
translationKey: django-llm-integration
category: ia-automatisation
kind: skill
license: "CC BY 4.0 (text), MIT (code)"
draft: false
---

Treat the model as a slow, costly, fallible external service whose output is untrusted input. Keep that boundary in one place.

## When to use

- A Django project gains a feature that calls an LLM: summaries, classification, extraction, chat, an assistant.

## Instructions

1. **One service module** (for example `ai/services.py`) is the only code that talks to the provider. Views and tasks call it; they do not import the SDK.
2. **Configuration.** Read the API key from the environment (the official SDK reads `ANTHROPIC_API_KEY` by default). Put the model name in settings, not in code, and check the current model list in the provider docs before choosing.
3. **Calls.** With the Anthropic Python SDK: `client.messages.create(model=..., max_tokens=..., system=..., messages=[...])`. Always set `max_tokens`, a request `timeout` and a bounded number of retries.
4. **Slow work leaves the request.** A call that can take seconds goes to a background job (for example Celery), with the result stored and the page polling or being notified. Use streaming when a user watches the answer appear.
5. **Handle failures.** Catch the SDK's connection, rate-limit and status errors; return a clear fallback to the user and log the request id, not the whole prompt.
6. **Cost and abuse control.** Record `usage` (input and output tokens) per call, enforce a per-user quota or rate limit, and cap input size. Consider prompt caching for a large repeated prefix.
7. **Treat output as untrusted.** Escape it in templates (never `|safe`), never pass it to `eval`, shell or raw SQL. For structured output, parse it and validate with a serializer or schema before use.
8. **Prompt injection.** Keep instructions in `system`, user and document text in clearly delimited data. Give tools the minimum permissions and require confirmation for actions with side effects. Never put secrets in the prompt.
9. **Privacy.** Send only the fields the task needs. Decide what is stored and for how long, and tell users.
10. **Tests.** Inject a fake client returning canned responses. CI never calls the real API. Test the failure paths (timeout, rate limit, malformed output).

## Pitfalls

- Hard-coded model names age; keep them in configuration.
- A blocking LLM call inside a synchronous view ties up a worker for its whole duration.
- Retrying without a limit multiplies cost during an outage.
- Logging full prompts can store personal data.
- A model confidently returns wrong output; design the feature so a wrong answer is visible and recoverable.

## Sources

- Anthropic, Messages API: https://docs.anthropic.com/en/api/messages
- Anthropic, Client SDKs: https://docs.anthropic.com/en/api/client-sdks
- Anthropic, Errors: https://docs.anthropic.com/en/api/errors
- Anthropic, Rate limits: https://docs.anthropic.com/en/api/rate-limits
- Anthropic, Streaming: https://docs.anthropic.com/en/docs/build-with-claude/streaming
- Anthropic, Tool use: https://docs.anthropic.com/en/docs/build-with-claude/tool-use
- Anthropic, Prompt caching: https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching
- Anthropic, Models: https://docs.anthropic.com/en/docs/about-claude/models
- Celery, First steps with Django: https://docs.celeryq.dev/en/stable/django/first-steps-with-django.html
- OWASP, Top 10 for LLM applications: https://owasp.org/www-project-top-10-for-large-language-model-applications/
