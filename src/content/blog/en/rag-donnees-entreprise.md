---
title: "RAG for Business: AI That Answers From Your Own Documents"
description: "RAG explained simply: when it helps, how it works, what makes it fail, and a starter example with Django, PostgreSQL and pgvector, plus how to test it."
date: 2026-12-15
updated: 2026-12-19
tags: ["rag", "enterprise-ai", "django", "pgvector", "embeddings"]
language: en
translationKey: rag-donnees-entreprise
image: ../../../assets/images/blog/rag-donnees-entreprise/cover.webp
imageAlt: "Abstract illustration: a network of linked dots where one larger amber dot stands for the retrieved passage"
draft: true
---

<!-- REMPLACER : cover image (cover.webp, original illustration generated for the site) with one of Wesley's, for example the ragkit test page showing a sourced answer on dummy documents. Update imageAlt. -->

**To make an AI answer from your own documents you usually do not need to train a model: you use RAG** (retrieval-augmented generation). When a question arrives, the system searches your documents for useful passages, hands them to the model, and asks it to answer only from them, citing its sources.

## How does RAG work?

<figure class="figure-wide">

![Two-row diagram of a RAG system: documents are split, embedded and stored once; at each question a search filtered by user rights finds passages, the model answers from them with sources or says it found nothing](../../../assets/images/blog/rag-donnees-entreprise/pipeline-en.svg)

<figcaption>Top row: preparation, done once. Bottom row: what happens at every question.</figcaption>

</figure>

<!-- REMPLACER : original generated diagram (pipeline-en.svg), to be replaced if Wesley wants to show ragkit's real architecture. -->

**Once, then at every update:**

1. gather the documents (procedures, catalogue, template contracts, FAQ);
2. split them into passages;
3. compute an *embedding* for each passage, a list of numbers that represents its meaning;
4. store everything in a database.

**At every question:**

1. find the passages closest to the question;
2. send them to the model with the question;
3. the model answers and names its sources, or says it does not know.

## Do you actually need RAG?

| Situation | Simpler solution |
|---|---|
| A few stable pages of documents | Give them to the model whole |
| Answers sit in a structured database (stock, invoices) | A query, called by the model as a tool |
| Twenty recurring questions | An FAQ |
| Many changing documents, varied questions | **RAG** |

RAG cannot add up this month's sales by reading PDFs. For figures, query the database.

## What makes RAG fail?

- **Dirty documents**: three versions of the same price list, unreadable scans. The model will confidently cite the wrong one.
- **Clumsy splitting**: a table cut in two, a condition separated from its exception.
- **Weak search**: product codes and proper names are often found better by keywords than by meaning. Hence combining both.
- **No permissions**: if search ignores access rights, an employee gets a passage from an HR file. Filtering must happen **inside the query**, before the model.
- **No refusal**: with no relevant passage, the system must say "I can't find it".
- **No measurement**: "looks good" is not a test.

## How do you check that it answers correctly?

Before coding, write 30 to 50 real questions with the expected answer and the document it lives in. Add questions that have **no answer** in your documents. After every change, measure separately:

1. is the right passage retrieved?
2. is the answer faithful to the passage?
3. does the system refuse when it should?

If the passage is not retrieved, switching the writing model will not help.

## A starting point with Django and PostgreSQL

If your app already uses PostgreSQL, the [pgvector](https://github.com/pgvector/pgvector) extension avoids adding a specialised database at the start.

```bash
pip install pgvector anthropic
```

```python
# migration: enable the extension
from django.db import migrations
from pgvector.django import VectorExtension

class Migration(migrations.Migration):
    operations = [VectorExtension()]
```

```python
# models.py
from django.db import models
from pgvector.django import VectorField

class Passage(models.Model):
    source = models.CharField(max_length=200)
    text = models.TextField()
    team = models.ForeignKey("auth.Group", on_delete=models.CASCADE)
    embedding = VectorField(dimensions=1024)
```

```python
# search.py: permissions are filtered BEFORE ranking
from pgvector.django import CosineDistance

def passages_for(user, question_vector, k=5, max_distance=0.6):
    return (
        Passage.objects
        .filter(team__in=user.groups.all())
        .annotate(distance=CosineDistance("embedding", question_vector))
        .filter(distance__lt=max_distance)
        .order_by("distance")[:k]
    )
```

`0.6` is a starting point to tune with your test questions, not a constant. If the function returns nothing, do not call the model: answer that the information was not found.

For embeddings, Anthropic does not offer its own model: its documentation recommends Voyage AI and suggests comparing other vendors; self-hosted models also exist. The same model must serve indexing and questions; if you change it, everything must be recomputed. The `1024` dimensions in the code depend on the model you pick, so match them.

For keyword search, PostgreSQL provides [full-text search](https://www.postgresql.org/docs/current/textsearch-controls.html) with language configurations such as `english` or `french`.

To plug this into an existing application, see [adding AI to an existing Django app](../add-ai-to-existing-django-app/).

### How was this code checked?
The Python syntax was checked. **It has never been run**: no PostgreSQL, no real embeddings.

[TO COMPLETE BY WESLEY: run this example (or replace it with an already tested ragkit excerpt) and describe what was run.]

## Where does your data go?

With an API, the question and the passages go to the model provider (and the documents to the embeddings provider). For each, check training use, retention period and processing location. At the time of writing, Anthropic states it does not train on commercial product data unless you agree, and OpenAI says the same for its API, with abuse-monitoring logs kept up to 30 days by default. Reread the current texts. If personal data is involved, data-protection rules apply.

## What I am building: ragkit

**ragkit** is my Python RAG toolkit, **still in development**. It is not a finished product, and its repository is private.

| Tested in real conditions | Not yet tested live |
|---|---|
| In-memory store, Chroma, Qdrant, PostgreSQL with pgvector (Neon) | OpenAI, Claude, Gemini and other online providers apart from Groq |
| Models through Groq and Ollama | |
| PDF documents, test page | |

It is designed not to answer when no passage is relevant, and to cite sources. The Django code above is an article example, separate from ragkit. (This comes from my project notes; the project was created on 14 December 2026.)

[TO COMPLETE BY WESLEY:
- confirm you want to name ragkit, and the table above on the publication date;
- one measured test (corpus, number of questions, result) and one difficulty met;
- a link only if the repository becomes public, after checking no key is in its history;
- does Wassa (MVP) use RAG retrieval? If not, do not tie it to this article.]

## FAQ

### What is RAG in one sentence?
An AI that fetches passages from your documents before it answers.

### Does RAG remove mistakes?
No. It reduces them and makes them checkable through sources, provided you display them.

### RAG or fine-tuning?
For knowledge that changes, RAG. Fine-tuning is better for imposing a style or a format.

### Can it read scanned PDFs?
After text recognition (OCR), with quality depending on the scan. Test on your worst documents.

### How much does it cost?
See [how much an AI assistant or custom software costs](../prix-assistant-ia-logiciel-sur-mesure/).

## Want to test it on your documents?

Send me ten questions and the documents that answer them (no sensitive data): it is the best specification. See the [services page](../../services/) or [get in touch](../../contact/).

## Sources

- pgvector, [pgvector repository](https://github.com/pgvector/pgvector) and [pgvector-python](https://github.com/pgvector/pgvector-python), accessed 15 December 2026.
- Anthropic, [Embeddings (Claude documentation)](https://platform.claude.com/docs/en/build-with-claude/embeddings), accessed 19 December 2026.
- PostgreSQL Global Development Group, [Text Search Controls](https://www.postgresql.org/docs/current/textsearch-controls.html), accessed 15 December 2026.
- Anthropic, [Is my data used for model training?](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training), accessed 15 December 2026.
- OpenAI, [Your data (API)](https://developers.openai.com/api/docs/guides/your-data), accessed 15 December 2026.
