---
title: "Mapping 1,000+ Telecom Sites: The WaveGuard Case Study"
description: "How a web app replaces Excel sheets to track compliance and location of over a thousand telecom sites: the need, the solution and a method you can reuse."
date: 2026-12-15
updated: 2026-12-19
tags: ["case-study", "mapping", "django", "compliance", "telecoms"]
language: en
translationKey: etude-de-cas-cartographie-sites-telecoms
image: ../../../assets/images/blog/etude-de-cas-cartographie-sites-telecoms/cover.webp
imageAlt: "Abstract illustration: a schematic map dotted with many grey points and a few amber points to check"
draft: true
---

<!-- REMPLACER : cover image (cover.webp, original illustration with no real data) with an authorised screenshot of WaveGuard using dummy data. Update imageAlt. -->

<!--
ANONYMISATION: the client is not named in this article (project decision). Do not add its name, logo,
screenshots or unvalidated figures without up-to-date written consent from the client.
-->

**WaveGuard is a web application that replaces Excel sheets to track the compliance status of more than 1,000 telecom sites, with an interactive map and statistics.** It has been in service since 2024 at a communications regulator. This case study describes the need, the approach, and what this kind of project offers another organisation.

[TO COMPLETE BY WESLEY: confirm these figures (over 1,000 sites, in service since 2024), their date, and state your exact role: alone, in a pair or in a team. My profile lists a full-stack developer role from April to December 2024 on this project.]

## At a glance

| | |
|---|---|
| Context | An electronic communications regulator (not named) |
| Need | Track compliance and location of sites, previously kept in Excel sheets |
| Solution | Web app: status per site, interactive map, statistics |
| Volume | Over 1,000 sites |
| In service | Since 2024 |
| My role | [TO COMPLETE BY WESLEY] |
| Technologies | Django, PostgreSQL, Leaflet, GeoJSON (from my project sheet) [TO COMPLETE BY WESLEY: confirm you may name them] |

## What was the problem?

Tracking lived in Excel sheets. A sheet tells you how many sites exist; it shows poorly where they are, or which ones are up to date.

[TO COMPLETE BY WESLEY: how tracking worked before (files, paper, letters?), who suffered, what it cost in time or errors, one concrete example with no confidential data.]

## Why a map?

A list says how many sites exist. A map shows **where** they are: you spot clusters, duplicate entries or obviously wrong coordinates, and you plan field visits.

[TO COMPLETE BY WESLEY: the questions officers answer with the map in WaveGuard.]

## What was built?

WaveGuard gives each site a compliance status, shows it on an interactive map and produces statistics.

[TO COMPLETE BY WESLEY: the main screens and one officer's journey, from adding a site to recording a compliance finding. One or two authorised screenshots with dummy data.]

## What difficulties come with this kind of project?

In mapping projects the usual difficulties are coordinate quality, displaying many points, and access rights.

[TO COMPLETE BY WESLEY: two or three difficulties actually met on WaveGuard. For each: the symptom, the cause, the fix, what you would do differently. Delete the intro sentence if it does not match.]

## What was the result?

- Over 1,000 sites in the application (to confirm).
- In use since 2024 (to confirm).

[TO COMPLETE BY WESLEY: one measured effect, for example the time to prepare an inspection before and after. With no measurement, describe what became possible, with no percentage.]

## Testimonial

[TO COMPLETE BY WESLEY: a quote from a person, with their written consent. Otherwise delete this section.]

## What does this kind of project offer another organisation?

The same structure works whenever you must track places and their condition: network branches, shops, boreholes, building sites, field equipment. The method:

<figure class="figure-wide">

![Four-step method for tracking places and their status: define the record, import and clean the data, show a map with filters, keep an inspection history](../../../assets/images/blog/etude-de-cas-cartographie-sites-telecoms/method-en.svg)

<figcaption>Four steps from a spreadsheet to a tracking map.</figcaption>

</figure>

<!-- REMPLACER : original generic diagram (method-en.svg); it shows no client data. -->

1. define the record for a place and what "compliant" means;
2. import existing data and flag doubtful coordinates;
3. show the map and the filters needed day to day;
4. keep an inspection history: who, when, which finding.

## FAQ

### Can an existing Excel file be imported?
Usually yes, with a cleaning step: coordinate formats, duplicates, place names. [TO COMPLETE BY WESLEY: what was done here.]

### Does the map work on a weak connection?
It depends on the base map and the number of points. Test it in real conditions.

### Can access be limited by person?
Yes, with roles: viewing, entry, validation, administration.

## Have sites to track?

See the [services page](../../services/) or [get in touch](../../contact/).

## Sources

This article describes the author's own project: the facts come from the author's project sheet (Upwork profile, read by the site team on 15 December 2026) and remain to be confirmed by the author. The four-step method is a general approach with no external source. No external figure or fact is put forward.
