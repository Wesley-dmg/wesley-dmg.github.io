---
title: "Radio site management system for Benin"
description: "Django web app tracking the compliance of 1,000+ radio sites in Benin: interactive map, filters, Excel import and inspection history."
date: 2026-12-15
tags: ["radio site management", "telecom compliance", "mapping", "interactive map", "Django"]
language: en
translationKey: telecom-compliance-platform
status: delivered
pillar: backend
stack: ["Django", "PostgreSQL", "Leaflet", "GeoJSON"]
image: ../../../assets/images/projects/telecom-compliance-platform.svg
imageAlt: "Dark abstract map with coloured points for sites and three panels: compliance status, interactive map and statistics. Anonymised illustration, no real map or client data."
featured: false
draft: false
---

![Dark abstract map with coloured points for sites and three panels: compliance status, interactive map and statistics. Anonymised illustration, no real map or client data.](../../../assets/images/projects/telecom-compliance-platform.svg)

## The problem

The compliance of radio sites was tracked in Excel sheets. A spreadsheet says how many sites exist; it shows poorly where they are and which ones are up to date.

## What I built

I replaced the spreadsheets with a web application, built alone with Django and PostgreSQL for a telecom organisation in Benin:

- **Compliance status per site**, visible at a glance.
- **Interactive map** (Leaflet, GeoJSON) with filters, for example by status.
- **Data import** from Excel or CSV, to carry over the old sheets.
- **Inspection history** for each site: who, when, what was found.
- **Statistics** across the whole set of sites.

More than 1,000 sites are recorded in the application.

## Stack

Django, PostgreSQL, Leaflet, GeoJSON.

## Status

Delivered in 2024. The client stays anonymous.

## Link

No link: this case stays anonymised. [Read the case study](/en/blog/etude-de-cas-cartographie-sites-telecoms/).
