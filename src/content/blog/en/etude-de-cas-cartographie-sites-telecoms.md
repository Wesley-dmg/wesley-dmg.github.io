---
title: "Mapping 1,000+ Telecom Sites: The WaveGuard Case Study"
description: "How a web app replaces Excel sheets to track compliance and location of over a thousand telecom sites: the need, the solution and a method you can reuse."
date: 2026-12-15
updated: 2026-12-19
tags: ["case-study", "mapping", "django", "compliance", "telecoms"]
language: en
translationKey: etude-de-cas-cartographie-sites-telecoms
category: python-django
image: ../../../assets/images/blog/etude-de-cas-cartographie-sites-telecoms/cover.webp
imageAlt: "Abstract illustration: a schematic map dotted with many grey points and a few amber points to check"
draft: false
---

**WaveGuard is a web application that replaces Excel sheets to track the compliance status of more than 1,000 telecom sites, with an interactive map and statistics.** It has been in service since 2024 at a communications regulator. This case study describes the need, the approach, and what this kind of project offers another organisation.

## At a glance

|  |  |
|---|---|
| Context | An electronic communications regulator (not named) |
| Need | Track compliance and location of sites, previously kept in Excel sheets |
| Solution | Web app: status per site, interactive map, statistics |
| Volume | Over 1,000 sites |
| In service | Since 2024 |
| Technologies | Django, PostgreSQL, Leaflet, GeoJSON |

## What was the problem?

Tracking lived in Excel sheets. A sheet tells you how many sites exist; it shows poorly where they are, or which ones are up to date.

## Why a map?

A list says how many sites exist. A map shows **where** they are: you spot clusters, duplicate entries or obviously wrong coordinates, and you plan field visits.

## What was built?

WaveGuard gives each site a compliance status, shows it on an interactive map and produces statistics.

## What difficulties come with this kind of project?

In mapping projects the usual difficulties are coordinate quality, displaying many points, and access rights.

## What was the result?

- Over 1,000 sites in the application.
- In use since 2024.

## What does this kind of project offer another organisation?

The same structure works whenever you must track places and their condition: network branches, shops, boreholes, building sites, field equipment. The method:

<figure class="figure-wide">

![Four-step method for tracking places and their status: define the record, import and clean the data, show a map with filters, keep an inspection history](../../../assets/images/blog/etude-de-cas-cartographie-sites-telecoms/method-en.svg)

<figcaption>Four steps from a spreadsheet to a tracking map.</figcaption>

</figure>

1. define the record for a place and what "compliant" means;
2. import existing data and flag doubtful coordinates;
3. show the map and the filters needed day to day;
4. keep an inspection history: who, when, which finding.

## FAQ

### Can an existing Excel file be imported?
Usually yes, with a cleaning step: coordinate formats, duplicates, place names.

### Does the map work on a weak connection?
It depends on the base map and the number of points. Test it in real conditions.

### Can access be limited by person?
Yes, with roles: viewing, entry, validation, administration.

## Have sites to track?

See the [services page](../../services/) or [get in touch](../../contact/).

## Sources

This article describes the author’s own project. The four-step method is a general approach with no external source. No external figure or fact is put forward.
