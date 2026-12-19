---
title: "Competitor price monitoring with Python: a script and its limits"
description: "Track competitor prices with Python: structured data, a SQLite history, an alert when the price disappears, plus the legal limits and the real cost of maintenance."
date: 2026-12-19
updated: 2026-12-19
tags: ["web-scraping", "python", "price-monitoring", "sqlite", "automation"]
language: en
translationKey: price-monitoring-python
image: ../../../assets/images/blog/price-monitoring-python/cover.png
imageAlt: "Diagram: a product page exposes JSON-LD Offer data, a script stores it in a SQLite history and raises an alert"
draft: true
---

**Automating price monitoring means reading the price of a few products on competitor sites at a fixed time, keeping every reading, and being told when something changes.** For a few dozen public pages, a Python script and a SQLite database are enough. The hard part is not writing the script but knowing when it is wrong.

<!-- REMPLACER : replace this diagram with a screenshot of your own price history (on a demo site or on pages you are allowed to read). -->
<figure class="figure-wide">

![Diagram of the price-monitoring script: the product page provides structured Offer data, the script saves it in a SQLite history and raises an alert if the price changes or disappears.](../../../assets/images/blog/price-monitoring-python/diagram.png)

<figcaption>From the displayed price to the alert: every reading is kept, and a missing price raises an alert.</figcaption>

</figure>

## Should you use a script, an online tool or a provider?

| Your situation | Reasonable choice |
|---|---|
| Fewer than 10 products, once a week | A spreadsheet filled by hand |
| Dozens of products, simple sites | A custom script (this article) |
| Thousands of items, marketplaces | A specialised price-tracking service |
| Prices shown only after login | Ask the supplier for a feed or an agreement |

If monitoring changes no decision, do not automate it. First write down what you will do when a competitor lowers a price.

## What exactly should you record?

The price alone misleads. Also note the **currency**, the **availability** (a low price on an out-of-stock product does not count), the **date** and the **page address**. Check by hand that you compare the same product: model, capacity, warranty, delivery cost.

## A sturdier method than CSS selectors

Many tutorials target the price by its position in the page (`.price`, `span.amount`). The smallest redesign breaks the script, sometimes with no visible error.

Many shops also publish [schema.org `Offer`](https://schema.org/Offer) structured data, meant for search engines, with the fields `price`, `priceCurrency` and `availability`. When it exists it is more stable. When it is missing you must go back to selectors, site by site.

## The full script

It uses only Python's standard library.

```python
import json
import sqlite3
import time
import urllib.error
import urllib.request
from html.parser import HTMLParser
from urllib.parse import urljoin
from urllib.robotparser import RobotFileParser

AGENT = "price-watch/1.0"
PRODUCTS = [
    # "https://example-shop.com/product/computer-x",
]


class JsonLd(HTMLParser):
    """Collects the content of <script type="application/ld+json"> tags."""

    def __init__(self):
        super().__init__()
        self.blocks, self._reading = [], False

    def handle_starttag(self, tag, attrs):
        if tag == "script" and dict(attrs).get("type") == "application/ld+json":
            self._reading = True
            self.blocks.append("")

    def handle_endtag(self, tag):
        if tag == "script":
            self._reading = False

    def handle_data(self, data):
        if self._reading:
            self.blocks[-1] += data


def find_offer(node):
    """Walks the JSON and returns the first object that has a price."""
    if isinstance(node, dict):
        if "price" in node:
            return node
        node = list(node.values())
    if isinstance(node, list):
        for item in node:
            found = find_offer(item)
            if found:
                return found
    return None


def extract_offer(html):
    parser = JsonLd()
    parser.feed(html)
    for block in parser.blocks:
        try:
            offer = find_offer(json.loads(block))
        except json.JSONDecodeError:
            continue
        if offer:
            return (
                float(offer["price"]),
                offer.get("priceCurrency", ""),
                str(offer.get("availability", "")).rsplit("/", 1)[-1],
            )
    return None


def download(url):
    req = urllib.request.Request(url, headers={"User-Agent": AGENT})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read().decode(r.headers.get_content_charset() or "utf-8", "replace")


def allowed(url):
    robots = RobotFileParser()
    try:
        robots.parse(download(urljoin(url, "/robots.txt")).splitlines())
    except urllib.error.HTTPError as e:
        return e.code == 404  # no file: allowed; any other error: abstain
    except urllib.error.URLError:
        return False
    return robots.can_fetch(AGENT, url)


def save(db, url, price, currency, stock):
    """Adds the reading and returns the previous price (or None)."""
    row = db.execute(
        "SELECT price FROM readings WHERE url = ? ORDER BY id DESC LIMIT 1", (url,)
    ).fetchone()
    db.execute(
        "INSERT INTO readings (url, price, currency, stock) VALUES (?, ?, ?, ?)",
        (url, price, currency, stock),
    )
    db.commit()
    return row[0] if row else None


def open_db(path="prices.db"):
    db = sqlite3.connect(path)
    db.execute(
        """CREATE TABLE IF NOT EXISTS readings (
            id INTEGER PRIMARY KEY, url TEXT, price REAL, currency TEXT,
            stock TEXT, read_at TEXT DEFAULT CURRENT_TIMESTAMP)"""
    )
    return db


def main():
    db = open_db()
    for url in PRODUCTS:
        if not allowed(url):
            print("Refused by robots.txt, or robots.txt unreadable:", url)
            continue
        try:
            offer = extract_offer(download(url))
        except (urllib.error.URLError, ValueError) as e:
            print("Failed:", url, e)
            continue
        if offer is None:
            print("ALERT: no price found, the page may have changed:", url)
            continue
        price, currency, stock = offer
        previous = save(db, url, price, currency, stock)
        if previous is not None and previous != price:
            print(f"Price changed: {previous} -> {price} {currency} ({url})")
        time.sleep(5)


if __name__ == "__main__":
    main()
```

Three deliberate choices:

- **History is kept.** Each reading is a new row, so you can see a trend.
- **A missing price raises an alert.** The worst tool is the one that keeps showing the old price.
- **A pause between pages.** You are a visitor, not a load test.

Its limits: no JavaScript rendering, one offer per page (check it is the right variant), and prices written in an unexpected form are reported as failures. The logic was tested on a fictional HTML page; it has not been run against a real shop.

## How do you run it every day?

On Linux, with `cron`:

```bash
0 7 * * * cd /home/me/watch && python3 prices.py >> log.txt 2>&1
```

On Windows, with Task Scheduler. Send alerts by email or messaging only once the readings have been reliable for a few days.

## Is it legal?

Reading a few public prices to stay informed is generally less sensitive than collecting personal data, but three limits exist. *This is not legal advice.*

- **The site's terms** may forbid automated collection.
- **Database rights.** In France, the producer of a database may forbid the extraction of a substantial part of its content ([article L342-1 of the Intellectual Property Code](https://www.wipo.int/wipolex/en/legislation/details/5589)), and repeated, systematic extraction of non-substantial parts can also be a problem. Do not copy a catalogue. Other countries have different rules.
- **Competition law.** Watching public prices does not allow you to agree on prices with a competitor.

See also the article on whether web scraping is legal. [TO COMPLETE BY WESLEY: link to the English version of that article once it is published.]

## How much does it cost?

The libraries used here are free. The real costs are hosting (a small server, or a computer left on) and above all **maintenance**: each redesign of a competitor's site needs a fix. Plan for it from the quote.

[TO COMPLETE BY WESLEY: the result of a real test on allowed pages (or a demo site), a screenshot of the history, and a price range for the service if he wants to display one.]

## FAQ

### How often should you read prices?
Once a day is enough for most small shops. Increase it only if your competitors change prices during the day and you can react.

### What if the competitor blocks robots?
Stop there. Getting around a block turns ordinary monitoring into a conflict.

### Can an AI extract the prices?
Yes, for pages that differ a lot, but each call costs money and a model can misread a number. Keep checks: expected currency, maximum plausible change.

### Does the script work with prices in CFA francs?
Yes, if the page publishes the price as structured data with the currency `XOF`.

## Want monitoring that runs without you?

You can [contact me](../../contact/) with the products and sites you have in mind: I will tell you plainly whether it can be done within the rules.

**Project in preparation:** DataHarvest, a Django data-collection tool, is not available yet. Price history, respect for `robots.txt` and export are part of what is planned. The script in this article is independent of it.

## Sources

*All pages below accessed 19 December 2026.*

- [Offer](https://schema.org/Offer), schema.org.
- [urllib.robotparser](https://docs.python.org/3/library/urllib.robotparser.html), Python documentation, Python Software Foundation.
- [French law on the rights of database producers](https://www.wipo.int/wipolex/en/legislation/details/5589), WIPO Lex (compare with the version in force on Légifrance).
