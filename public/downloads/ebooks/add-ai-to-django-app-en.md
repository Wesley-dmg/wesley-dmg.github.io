# Adding AI to a Django application

**Author:** Wesley Domingo
**License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You may share and adapt this text, including commercially, if you credit the author and indicate changes. Code snippets: MIT.
**Version:** 1.0 (draft, December 2026)

A short, practical guide to adding a large language model (LLM) feature to an existing Django project without turning the project into a mess. It is written from the official documentation of Django, Celery and the Anthropic API, not copied from them. Examples use the Anthropic Python SDK; the structure works with any provider.

## 1. Think of the model as an unreliable remote service

An LLM call is slow (seconds), costs money per use, can fail, can be rate-limited, and can return wrong or unexpected output. Design for that from the start, and the rest of this guide follows.

Before writing code, answer four questions:

1. What exact task will the model do (summarise, classify, extract, answer)?
2. What happens when it is wrong? Can the user see and correct it?
3. What data leaves your system, and are you allowed to send it?
4. What is the maximum acceptable cost per user per month?

## 2. Put the provider behind one module

Create one module, for example `ai/services.py`. It is the only place that imports the SDK and builds prompts. Views, forms and tasks call plain functions such as `summarise_ticket(text) -> Summary`.

```python
# ai/services.py
import anthropic
from django.conf import settings

_client = anthropic.Anthropic(timeout=30.0, max_retries=2)  # key read from ANTHROPIC_API_KEY

def summarise(text: str) -> str:
    response = _client.messages.create(
        model=settings.AI_MODEL,      # configuration, not code
        max_tokens=400,
        system="You summarise support tickets in three sentences.",
        messages=[{"role": "user", "content": text[:8000]}],
    )
    return response.content[0].text
```

Benefits: one place to change the model, add logging, cap input, count tokens, and replace the client with a fake in tests.

## 3. Configuration and secrets

- The API key lives in the environment, never in the repository. The SDK reads `ANTHROPIC_API_KEY` by default.
- The model name is a setting. Check the provider's current model list before choosing, and expect to change it.
- Set a request timeout and a small, fixed number of retries.

## 4. Do not block the web request

A call that may take several seconds should not hold a web worker. Options:

- **Background job** (for example Celery): the view creates a record with status `pending`, enqueues a task, and the page checks the status or is notified when it is `done`.
- **Streaming**: when the user watches the answer appear, stream tokens to the browser. Plan for ASGI or a worker setup that supports long responses.

Store the result with the input reference, the model name, the token counts, and a timestamp. That makes debugging, cost tracking and re-running possible.

## 5. Handle failure on purpose

Catch the SDK's errors for connection problems, rate limits and API status errors. Show the user a clear message and a way to continue without AI. Log the request id and error class, not the full prompt. Do not retry forever: a limit on retries stops an outage from multiplying your bill.

## 6. Control cost and abuse

- Record input and output token counts for every call.
- Apply a per-user quota or rate limit, in the view or with Django REST framework throttling.
- Cap the size of the input you accept.
- Consider prompt caching when a long prefix repeats.
- Add an alert on daily spend.

## 7. Treat the output as untrusted input

The model's text is data from outside your system.

- Escape it in templates. Never mark it `|safe`.
- Never pass it to `eval`, a shell, or raw SQL.
- For structured output, parse it and validate it with a serializer or schema; reject what does not fit.
- If the model can call tools, give each tool the minimum rights, and ask the user to confirm any action with side effects.

## 8. Prompt injection

Text the user supplies, or text from a web page or document you feed the model, can contain instructions. Keep your own instructions in the system prompt, wrap outside content as clearly delimited data, never put secrets in the prompt, and never let model output decide security questions such as who may see what. Filtering helps; permissions in your own code are what protect you.

## 9. Privacy

Send only the fields the task needs. Remove or avoid personal data when you can. Decide how long prompts and answers are stored, and tell users in your privacy page. Check the provider's data-handling terms for your use.

## 10. Test without the network

Inject a fake client that returns canned answers, and test: a normal answer, an empty answer, malformed structured output, a timeout, a rate limit. The test suite must never call the real API.

```python
def test_summary_failure_shows_fallback(monkeypatch, client):
    monkeypatch.setattr("ai.services.summarise", lambda text: (_ for _ in ()).throw(TimeoutError()))
    response = client.post("/tickets/1/summarise/")
    assert "unavailable" in response.content.decode()
```

## 11. Launch checklist

- [ ] One service module; no SDK imports elsewhere
- [ ] API key in the environment; model name in settings
- [ ] Timeout, bounded retries, `max_tokens` set
- [ ] Slow calls in background jobs or streamed
- [ ] Errors handled with a visible fallback
- [ ] Token usage recorded; quota and spend alert in place
- [ ] Output escaped and validated; tools least-privileged
- [ ] Personal data minimised; retention decided and documented
- [ ] Tests use a fake client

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
- Django, Security in Django: https://docs.djangoproject.com/en/stable/topics/security/
- Django REST framework, Throttling: https://www.django-rest-framework.org/api-guide/throttling/
- OWASP, Top 10 for LLM applications: https://owasp.org/www-project-top-10-for-large-language-model-applications/

## License

"Adding AI to a Django application" by Wesley Domingo is licensed under CC BY 4.0: https://creativecommons.org/licenses/by/4.0/
