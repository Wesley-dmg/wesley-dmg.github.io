---
title: "Python Web Scraping Example: A Complete, Polite Scraper"
description: "A complete Python scraper: robots.txt, limited pace, retries, data checks, a test and CSV export for Excel. Run on 50 pages with BeautifulSoup."
date: 2026-12-15
updated: 2026-12-19
tags: ["web-scraping", "python", "beautifulsoup", "requests", "csv"]
language: en
translationKey: web-scraping-python-exemple
image: ../../../assets/images/blog/web-scraping-python-exemple/cover.webp
imageAlt: "Abstract illustration: a table of collected data rows with an amber-outlined header"
draft: true
---

<!-- REMPLACER : cover image (cover.webp, original illustration generated for the site) with a screenshot by Wesley of the terminal and the CSV open in Excel. Update imageAlt. -->

**For a page whose data is already in the HTML, Requests and BeautifulSoup are enough.** What separates a throwaway script from a reliable collection is not the library: it is delays, retries, reading `robots.txt`, checking the results and having a test.

We collect the title, price, availability and address of the books on [books.toscrape.com](https://books.toscrape.com/), a fictional bookshop **built for practising scraping**.

Result of the test run on 15 December 2026: **50 pages, 1,000 rows, 118 seconds**, with a one-second pause between pages. (That run used the French-named version of the script; the code below is the same script with English names, so rerun it before quoting the figures.)

[TO COMPLETE BY WESLEY: rerun the script, put in your own measurement, add a screenshot of the terminal and of the file open in Excel, and the link to the public GitHub repository.]

## What should you check before coding?

1. **Is there an API or an export?** It is more stable than reading HTML.
2. **What do the site and the law say?** See [is web scraping legal?](../web-scraping-legal/)
3. **Is the data in the HTML?** View the page source. If it is not there, JavaScript loads it: look for the JSON request in the browser's developer tools, and use an automated browser (Playwright) only as a last resort.

## How do you set up the environment?

```bash
python -m venv .venv
.venv\Scripts\activate
pip install requests beautifulsoup4 pytest
```

On Linux or macOS: `source .venv/bin/activate`. In the `USER_AGENT` below, put an address where you can be reached.

## What does the complete script look like? (`collect.py`)

<figure class="figure-wide">

![Pipeline of the example scraper: read robots.txt, fetch the page with timeout and retries, parse the HTML, check that rows were found, write a CSV for Excel; a one-second pause between pages, and a refusal stops the run](../../../assets/images/blog/web-scraping-python-exemple/pipeline-en.svg)

<figcaption>The five steps of the script, with the pause between pages and the stop on refusal.</figcaption>

</figure>

<!-- REMPLACER : original generated diagram (pipeline-en.svg). -->

```python
"""Collect the books of books.toscrape.com (a practice site) into a CSV."""
import csv
import logging
import sys
import time
from urllib.parse import urljoin
from urllib.robotparser import RobotFileParser

import requests
from bs4 import BeautifulSoup
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

BASE = "https://books.toscrape.com/"
USER_AGENT = "demo-collector/1.0 (+https://YOUR-DOMAIN/contact)"
DELAY = 1.0  # seconds between two pages
FIELDS = ["title", "price_gbp", "in_stock", "url"]

log = logging.getLogger("collect")


def make_session() -> requests.Session:
    session = requests.Session()
    session.headers["User-Agent"] = USER_AGENT
    retry = Retry(
        total=3,
        backoff_factor=1,  # growing waits between attempts
        status_forcelist=[429, 500, 502, 503, 504],
        allowed_methods=["GET"],
    )
    session.mount("https://", HTTPAdapter(max_retries=retry))
    return session


def load_robots(session: requests.Session) -> RobotFileParser:
    robots = RobotFileParser()
    response = session.get(urljoin(BASE, "robots.txt"), timeout=10)
    if 400 <= response.status_code < 500:
        robots.parse([])  # no file: no rules (RFC 9309)
    else:
        response.raise_for_status()  # server error: hold back
        robots.parse(response.text.splitlines())
    return robots


def parse_page(html: str, page_url: str) -> tuple[list[dict], str | None]:
    soup = BeautifulSoup(html, "html.parser")
    rows = []
    for card in soup.select("article.product_pod"):
        link = card.select_one("h3 a")
        price = card.select_one(".price_color").get_text(strip=True)
        rows.append({
            "title": link["title"],
            "price_gbp": float(price.lstrip("£")),
            "in_stock": "In stock" in card.select_one(".availability").get_text(),
            "url": urljoin(page_url, link["href"]),
        })
    next_link = soup.select_one("li.next a")
    return rows, urljoin(page_url, next_link["href"]) if next_link else None


def crawl(max_pages: int) -> list[dict]:
    session = make_session()
    robots = load_robots(session)
    url, rows, pages = BASE, [], 0
    while url and pages < max_pages:
        if not robots.can_fetch(USER_AGENT, url):
            log.warning("Refused by robots.txt: %s", url)
            break
        response = session.get(url, timeout=(5, 20))
        response.raise_for_status()
        response.encoding = "utf-8"  # otherwise "£" is decoded wrongly
        page_rows, url = parse_page(response.text, response.url)
        if not page_rows:
            raise RuntimeError(f"No products on {response.url}: has the page changed?")
        rows.extend(page_rows)
        pages += 1
        log.info("page %d: %d products", pages, len(page_rows))
        if url:
            time.sleep(DELAY)
    return rows


def write_csv(rows: list[dict], path: str) -> None:
    with open(path, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDS, delimiter=";")
        writer.writeheader()
        writer.writerows(rows)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(message)s")
    start = time.monotonic()
    data = crawl(max_pages=int(sys.argv[1]) if len(sys.argv) > 1 else 50)
    write_csv(data, "books.csv")
    log.info("%d rows in %.0f s", len(data), time.monotonic() - start)
```

```bash
python collect.py 3     # try three pages
python collect.py       # the whole catalogue
```

## Why these choices?

| Choice | Problem avoided |
|---|---|
| `timeout` everywhere | A script stuck forever |
| `Retry` with waits | Failing on the first transient error, or hammering a site |
| Reading `robots.txt` | Ignoring a refusal from the site |
| Pause between pages | Loading other people's servers |
| `raise_for_status` | Treating an error page as data |
| Error on zero products | An empty file delivered with nobody noticing |
| `utf-8-sig` and `;` | Mangled accents and merged columns in Excel with a European locale |

Here `robots.txt` returns a 404: the file does not exist, which RFC 9309 treats as no rules. A 500 error, by contrast, means "unknown", and the script stops.

## How do you test it without touching the site?

If the site changes, learn it from a test, not from a client. Test the parsing on a fixed snippet (`test_collect.py`):

```python
from collect import parse_page

HTML = """
<article class="product_pod">
  <h3><a href="a-book_1/index.html" title="A Book">A Bo...</a></h3>
  <p class="price_color">£12.50</p>
  <p class="instock availability">In stock</p>
</article>
<li class="next"><a href="page-3.html">next</a></li>
"""


def test_parse_page():
    rows, next_url = parse_page(HTML, "https://books.toscrape.com/catalogue/page-2.html")
    assert rows == [{
        "title": "A Book",
        "price_gbp": 12.5,
        "in_stock": True,
        "url": "https://books.toscrape.com/catalogue/a-book_1/index.html",
    }]
    assert next_url == "https://books.toscrape.com/catalogue/page-3.html"
```

```bash
pytest
```

### How was this code checked?
The French-named script was run on 15 December 2026 (Python 3.12, requests 2.34.2, beautifulsoup4 4.15.0): 50 pages, 1,000 rows, 118 s. For the test, the function was called directly; **`pytest` itself was not run**. The English renaming has not been run separately.

[TO COMPLETE BY WESLEY: run `collect.py` and `pytest` from this version and note the results.]

## And for a real project?

You usually need to add: a database to keep history, duplicate detection, scheduling, an alert when the row count drops, and the rule "a refusal (401, 403, CAPTCHA) stops the collection, it is not bypassed".

Those are the needs of DataHarvest, a Django data-collection tool that is **currently in preparation**: it is not available yet.

## FAQ

### BeautifulSoup, Scrapy or Playwright?
BeautifulSoup for a few HTML pages. Scrapy for large volumes and complex crawls. Playwright when content only exists after JavaScript runs.

### How do I get an Excel file?
The CSV above opens in Excel: the `;` separator and `utf-8-sig` encoding are chosen for that.

### What if I get blocked?
Stop, slow down, read the terms, ask for access or an API. Bypassing a block changes the legal nature of the collection.

### Can ChatGPT or Claude write the scraper?
They help write code. Checking selectors, results and rules remains your responsibility.

## Need this data without writing the script?

See the [services page](../../services/) or [get in touch](../../contact/).

## Sources

Accessed 15 December 2026.

- Zyte (Scrapinghub), [Scraping sandbox: books.toscrape.com](https://books.toscrape.com/) and [toscrape.com](https://toscrape.com/).
- Python Software Foundation, [urllib.robotparser](https://docs.python.org/3/library/urllib.robotparser.html).
- IETF, [RFC 9309, Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html).
- urllib3, [Retry](https://urllib3.readthedocs.io/en/stable/reference/urllib3.util.html#urllib3.util.Retry).
- Requests, [documentation](https://requests.readthedocs.io/).
- Leonard Richardson, [Beautiful Soup documentation](https://www.crummy.com/software/BeautifulSoup/bs4/doc/).
