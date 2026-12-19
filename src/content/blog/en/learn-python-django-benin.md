---
title: "Learn Python and Django from Benin: where to start"
description: "A 12-week path with free resources, projects to build, the versions to install and tips for learning on a limited connection, written from Cotonou."
date: 2026-12-19
updated: 2026-12-19
tags: ["python", "django", "learn-to-code", "benin", "cotonou"]
language: en
translationKey: learn-python-django-benin
image: ../../../assets/images/blog/learn-python-django/cover.png
imageAlt: "Timeline of a 12-week path in five blocks: Python, Git, web basics, Django, going online"
draft: true
---

**Start with Python alone for about four weeks, then move to Django with a small useful project that you put online.** You do not need a school to begin: a computer, free resources and regular practice are enough. Guidance becomes useful to avoid staying stuck and to get your code reviewed.

*Versions checked on 15 December 2026 and rechecked on 19 December 2026.*

<!-- REMPLACER : replace this timeline with an illustration of your choice, for example a photo of a training session (with the participants' consent). -->
<figure class="figure-wide">

![Timeline of the 12-week path: Python in weeks 1 to 4, Git in week 5, web basics in weeks 6 and 7, Django in weeks 8 to 11, going online in week 12.](../../../assets/images/blog/learn-python-django/diagram.png)

<figcaption>The path in five blocks: each block ends with a project.</figcaption>

</figure>

## What do you need?

- A computer (Windows, Linux or macOS). A phone is not enough to learn seriously.
- A [current Python](https://www.python.org/downloads/): the latest release is 3.15; **3.13 or 3.14** are fine.
- Django: the current version is [6.1](https://www.djangoproject.com/download/), which needs Python 3.12 or later ([compatibility](https://docs.djangoproject.com/en/stable/faq/install/)). Version 5.2 is the long-term-support release, maintained until April 2028.
- A code editor and Git.
- **5 to 10 hours a week.** Regularity matters more than long sessions.

## The 12-week path

Durations are indicative, for a beginner. Take more time if you need it.

| Weeks | Learn | Project to build |
|---|---|---|
| 1-2 | Variables, conditions, loops, functions | A change-giving calculator |
| 3-4 | Lists, dictionaries, files, errors | An expense notebook saved in a file |
| 5 | Git, virtual environment, `pip` | Publish your projects on GitHub |
| 6-7 | HTML, basic CSS, HTTP | A presentation page |
| 8-10 | Django: models, views, templates, forms, admin | Stock management for a shop |
| 11 | User accounts, permissions, tests | Access reserved to the manager |
| 12 | Going online | Your application reachable by another person |

## Your first exercise

```python
def make_change(amount: int) -> dict[int, int]:
    """Splits an amount in CFA francs into banknotes and coins."""
    result = {}
    for value in (10000, 5000, 2000, 1000, 500, 200, 100, 50, 25, 10, 5):
        count, amount = divmod(amount, value)
        if count:
            result[value] = count
    return result


print(make_change(17850))
```

When it works, ask yourself: what happens with 17,853? With a negative amount? Finding those cases is part of the job. The syntax was checked; run it yourself and compare with your own calculation.

## Which free resources are there?

| Resource | For whom | Limit |
|---|---|---|
| [Django Girls tutorial](https://tutorial.djangogirls.org/en/) | Complete beginners, from zero to a blog online | An introduction, not a full course |
| [Official Python tutorial](https://docs.python.org/3/tutorial/) | Someone with some programming notions | Dense for a very first contact |
| [Official Django tutorial](https://docs.djangoproject.com/en/stable/intro/tutorial01/) | After the Python basics | Demands rigour |

Choose **one** main resource and finish it before opening another. The Django Girls tutorial also exists in French if that helps.

## How do you learn on a limited connection?

- Download the [Python documentation](https://docs.python.org/3/download.html) to read it offline.
- Prefer text to videos.
- Install your packages in one go when the connection is good.
- Django uses SQLite by default: no database server to install to get started.

## Should you use an AI to learn?

Yes, to have an error explained or to review code you wrote. Avoid having it write your exercises: you would not know how to fix the result. A simple rule: keep no line you cannot explain.

## Alone, online or with a trainer in Cotonou?

| | Cost | Advantage | Risk |
|---|---|---|---|
| Alone | Connection and time | Freedom | Giving up at the first block |
| Online course | Varies | Structure | Watching without practising |
| Trainer or centre | Paid | Feedback on your code | Uneven quality |

Places like [BloLab](https://blolab.bj/) (Cotonou, Parakou) present themselves as digital spaces: ask about their exact training before committing.

Before paying for a course, ask for the written programme, the practice time, who reviews the code, the project completed at the end, and what happens if you fall behind. Be wary of guaranteed-job promises.

## A course with me

I give Python and Django training. [TO COMPLETE BY WESLEY: format (in person in Cotonou or remote), required level, length, programme, price in CFA francs if he wants to show it, next date, and a student's feedback with their consent.]

To talk about it: [contact me](../../contact/).

## What next, after the 12 weeks?

Learn PostgreSQL, APIs (Django REST Framework), tests and background tasks (see [background AI jobs with Django and Celery](../django-celery-ai-background-jobs/)). Build a project for a real person: a shopkeeper, an association, a school. A project in use teaches you more than ten tutorials.

## FAQ

### How long does it take to find a job or a client?
Nobody can guarantee it. Twelve weeks give you foundations, not professional experience.

### Do you need to be good at maths?
Not for everyday web development. Logic and patience matter more.

### Python or JavaScript to start?
Both work. Python is readable and also leads to automation and AI; you will still need a little JavaScript for the web.

### Do you need a degree?
Not to learn. For a job, requirements vary; visible projects help in every case.

## Sources

*All pages below accessed 19 December 2026. Recheck version numbers on the day you publish.*

- [Download Python](https://www.python.org/downloads/), Python Software Foundation.
- [Download Django](https://www.djangoproject.com/download/) and [FAQ: which Python versions are supported](https://docs.djangoproject.com/en/stable/faq/install/), Django Software Foundation.
- [Django Girls tutorial](https://tutorial.djangogirls.org/en/), Django Girls.
- [Python tutorial](https://docs.python.org/3/tutorial/) and [Django tutorial](https://docs.djangoproject.com/en/stable/intro/tutorial01/), official documentation.
- [BloLab](https://blolab.bj/), home page.
