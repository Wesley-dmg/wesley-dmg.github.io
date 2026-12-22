---
title: "Quantix: offline stock and point-of-sale software"
description: "Quantix, offline stock management and point-of-sale software for shops: real-time stock, barcodes, margins, A4 invoices or 80 mm receipts, stocktaking."
date: 2026-12-15
tags: ["inventory management", "point of sale software", "offline POS", "shop management software", "Django"]
language: en
translationKey: quantix
status: in-service
pillar: backend
stack: ["Django", "PostgreSQL", "Tailwind", "WeasyPrint"]
image: ../../../assets/images/projects/quantix.svg
imageAlt: "Dark schematic of a stock and cash-register application: a bar chart of stock levels, a paper receipt and two small panels for user roles and invoice formats. Illustration."
featured: true
draft: false
---

![Dark schematic of a stock and cash-register application: a bar chart of stock levels, a paper receipt and two small panels for user roles and invoice formats. Illustration.](../../../assets/images/projects/quantix.svg)

## The problem

A shop owner needs to know the stock at any time, and to sell and invoice without juggling a notebook, a spreadsheet and a till program. And when the internet goes down, selling must not stop.

## What I built

I built the back end and the application with Django and PostgreSQL. Quantix brings stock and till together in one tool:

- **Real-time stock**: each sale updates the stock, with alerts and a history of every movement.
- **Offline till**: sales continue without internet and synchronise when the connection returns.
- **Barcode support**, to sell and count stock faster.
- **Margins** calculated on the products sold.
- **A4 invoices or 80 mm receipts**, generated with WeasyPrint.
- **User roles**: everyone sees and does what fits their job.
- **Physical stocktaking and loss tracking**, to spot discrepancies.
- **Reports** exportable to Excel or PDF.

## Who it is for

Shops, small retailers and traders who want to replace the notebook and spreadsheets with a single stock and till tool.

## Stack

Django, PostgreSQL, Tailwind, WeasyPrint.

## Status

In service since January 2026 at one shop.

## Link

No public demo for now.
