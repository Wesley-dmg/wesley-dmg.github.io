---
title: "Scraping Google Maps for leads: what is allowed and a clean method"
description: "What Google's terms and the law (EU, France, Benin) allow, what the Places API costs and forbids you to store, and a clean lead-list method with a Python script."
date: 2026-12-19
updated: 2026-12-19
tags: ["web-scraping", "google-maps", "lead-generation", "gdpr", "benin"]
language: en
translationKey: google-maps-prospecting
image: ../../../assets/images/blog/google-maps-prospecting/cover.png
imageAlt: "Diagram in four steps: OpenStreetMap, the Overpass API, a CSV file that keeps the source URL, and an opt-out list"
draft: true
---

**Short answer: bulk-scraping Google Maps to build a lead list goes against Google's terms, and even the official API does not let you store names and phone numbers in your own database.** You can still prospect cleanly: start from open data or the companies' own websites, record where each line came from, and respect the right to object (or get consent, depending on the country).

*Rules read on 15 December 2026 and partly rechecked on 19 December 2026. This article is not legal advice.*

<!-- REMPLACER : replace this diagram with an illustration or a screenshot of your own CSV file (no real phone numbers). -->
<figure class="figure-wide">

![Diagram of the proposed method: OpenStreetMap data under the ODbL licence is queried through the Overpass API, produces a CSV file that keeps the source URL of every row, and an opt-out list is checked before any message is sent.](../../../assets/images/blog/google-maps-prospecting/diagram.png)

<figcaption>The clean method: a reusable source, a trace of where each row came from, an opt-out list.</figcaption>

</figure>

## Is it legal to scrape Google Maps?

Two separate questions: Google's rules, and the law on personal data.

**Google's rules.** The [Google Maps additional terms](https://maps.google.com/help/terms_maps/) (changed on 27 January 2026) forbid bulk downloading and building bulk feeds (point 2.3). They also forbid using Maps to create or enrich a directory, mailing or solicitation list for a service that replaces or closely resembles Maps (point 2.4). Point 2.4 is narrower than it sounds, but point 2.3 remains very broad.

**The law.** The phone number of a limited company is not treated like the personal mobile of a craftsman. As soon as a piece of information identifies a person, data protection rules apply, even if it is shown publicly.

In France, the data protection authority (CNIL) says that [web scraping is not forbidden in itself but is assessed case by case](https://www.cnil.fr/fr/focus-interet-legitime-collecte-par-moissonnage) (page of 19 June 2025). That page was written for AI training datasets, so applying it to prospecting is reasoning by analogy. Its requirements still make a good checklist: define the collection criteria in advance, discard useless data, and exclude sites that object through `robots.txt` or a CAPTCHA.

## What does the Google Places API allow?

It is the official way to query Maps, but it is not designed to build a prospecting file.

| Point | Rule on 15 December 2026 |
|---|---|
| Results per text search | [60 at most](https://developers.google.com/maps/documentation/places/web-service/text-search), in pages of 20 |
| Phone and website | Trigger the "Text Search Enterprise" rate |
| [Price](https://developers.google.com/maps/billing-and-pricing/pricing) of that rate | 1,000 free calls per month, then $35 per 1,000 (up to 100,000) |
| [Storage](https://developers.google.com/maps/documentation/places/web-service/policies) | You may keep the `place_id`; latitude and longitude for 30 days; no copy of names and addresses |

In other words, the API suits **displaying** results inside an application, or spotting places and fetching their details later through the `place_id`. It does not suit exporting "name + phone" to Excel and using it afterwards.

## What about one-click Maps export tools?

Browser extensions and online services often work, technically. But the tool changes nothing about Google's terms or your duties toward the people you contact: you are the one using the file. Before buying, ask where the data comes from, when it was collected, and how a person can ask for deletion.

## What is a clean method for finding leads?

1. **Write the target:** trade, city, and the reason your offer concerns their business.
2. **Start from a reusable source:** [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL licence, attribution required), an official register or directory that allows reuse, or the company's own website.
3. **Complete at the source:** the "Contact" page of the company's site, respecting its `robots.txt`.
4. **Record for each row** the original URL and the date.
5. **Prefer generic addresses** (`contact@`, `info@`).
6. **Keep an opt-out list** and check it before every send.

## A working example: pharmacies in Cotonou

This script queries OpenStreetMap through the Overpass API, with no key and no library to install.

```python
import csv
import json
import urllib.parse
import urllib.request

QUERY = """
[out:json][timeout:60];
area["name"="Cotonou"]["boundary"="administrative"]->.city;
nwr["amenity"="pharmacy"](area.city);
out tags center;
"""

req = urllib.request.Request(
    "https://overpass-api.de/api/interpreter",
    data=urllib.parse.urlencode({"data": QUERY}).encode(),
    headers={"User-Agent": "demo-prospecting/1.0"},
)
with urllib.request.urlopen(req, timeout=90) as response:
    elements = json.load(response)["elements"]

with open("pharmacies.csv", "w", newline="", encoding="utf-8-sig") as f:
    writer = csv.writer(f, delimiter=";")
    writer.writerow(["name", "phone", "website", "source"])
    for element in elements:
        tags = element.get("tags", {})
        writer.writerow([
            tags.get("name", ""),
            tags.get("phone") or tags.get("contact:phone", ""),
            tags.get("website") or tags.get("contact:website", ""),
            f"https://www.openstreetmap.org/{element['type']}/{element['id']}",
        ])

print(len(elements), "places written to pharmacies.csv")
```

Run on 15 December 2026, it returned **80 places, 6 with a phone number and none with a website**. That is the limit to know: open data gives a good starting list, but contact details are often missing and must be checked. The public Overpass server is shared, and its [guidelines](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html) ask for moderate use.

[TO COMPLETE BY WESLEY: run the script again, add a screenshot of the CSV, and say how the missing numbers are completed.]

## Can you then send emails, SMS or call?

It depends on the recipient's country. The table shows two examples; other countries have their own rules.

| Recipient | Email or SMS | Phone call |
|---|---|---|
| **France, business contact** | [Right to object](https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique), prior information, message related to their profession | [Right to object](https://www.cnil.fr/fr/prospection-commerciale-par-telephone-hors-automate-dappel-quelles-sont-les-regles) |
| **France, individual** | Prior consent | Prior consent since 11 August 2026 |
| **Benin, individual** | Prior consent, except existing customers under conditions | See below |
| **Benin, company** | No consent only if the contact details are impersonal | See below |

In Benin, [law no. 2017-20 (the digital code)](https://www.afapdp.org/wp-content/uploads/2018/06/Benin-Loi-2017-20-Portant-code-du-numerique-en-Republique-du-Benin.pdf) forbids, in article 332, direct marketing by electronic communication, fax, email or SMS without prior consent, and the sender must be able to prove that consent. Article 333 sets the exceptions summarised above. For ordinary voice calls, have your case confirmed by a lawyer or by the data protection authority (APDP).

The practical consequence: **in Benin, a number found on a map does not entitle you to send a WhatsApp or SMS campaign.**

## FAQ

### Is scraping Google Maps illegal?
It breaks Google's terms. Its legality then depends on the data collected, the country and the use. Bulk collection of personal contact details without informing the people is the riskiest situation.

### How much does the Places API cost for 5,000 searches with phone numbers?
At the rate above: 1,000 free, then 4,000 × $35 / 1,000, so $140 for the month. That does not give you the right to keep the numbers.

### Can I keep API results in an Excel file?
Not names, addresses or numbers: the Places policy exempts only the `place_id` (and, temporarily, the coordinates).

### What is a free alternative to Google Maps?
OpenStreetMap, with coverage that varies a lot between cities, as the example above shows.

## Need a lead list built properly?

If you have a need like this, you can [contact me](../../contact/): I will tell you plainly whether it can be done within the rules, and whether it is worth it.

**Project in preparation:** DataHarvest, a Django data-collection tool, is not available yet. It is meant to respect `robots.txt`, clean and export data, and never bypass a site's protections.

[TO COMPLETE BY WESLEY: a sample deliverable before publication; update DataHarvest's status once its code exists.]

## Sources

*All pages below accessed 19 December 2026.*

- [Google Maps additional terms](https://maps.google.com/help/terms_maps/), Google.
- [Places API policies](https://developers.google.com/maps/documentation/places/web-service/policies), [Text Search](https://developers.google.com/maps/documentation/places/web-service/text-search) and [pricing](https://developers.google.com/maps/billing-and-pricing/pricing), Google Maps Platform.
- [Legitimate interest and web scraping](https://www.cnil.fr/fr/focus-interet-legitime-collecte-par-moissonnage), CNIL (in French).
- [Commercial prospecting by email](https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique) and [by phone](https://www.cnil.fr/fr/prospection-commerciale-par-telephone-hors-automate-dappel-quelles-sont-les-regles), CNIL (in French).
- [Law no. 2017-20 on the digital code of the Republic of Benin](https://www.afapdp.org/wp-content/uploads/2018/06/Benin-Loi-2017-20-Portant-code-du-numerique-en-Republique-du-Benin.pdf), AFAPDP (articles 332 and 333, in French).
- [Copyright and licence](https://www.openstreetmap.org/copyright), OpenStreetMap Foundation.
- [Overpass API usage guidelines](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html), Overpass API documentation.
