---
title: "DataHarvest : collecte de données responsable"
description: "DataHarvest, outil Django de collecte responsable de données web : profil JSON par site, nettoyage, historique des prix, export. En préparation."
date: 2026-12-15
tags: []
language: fr
translationKey: dataharvest
status: in-preparation
pillar: automation
stack: ["Django"]
image: ../../../assets/images/projects/dataharvest.svg
imageAlt: "Schéma sombre d’un pipeline de collecte de données en quatre étapes, aux contours en pointillés : pages web, profil de site, nettoyage, export. Illustration."
featured: false
draft: false
---

![Schéma sombre d’un pipeline de collecte de données en quatre étapes, aux contours en pointillés : pages web, profil de site, nettoyage, export. Illustration.](../../../assets/images/projects/dataharvest.svg)

## Le problème

DataHarvest vise à collecter des données sur des sites web de façon responsable : le fichier robots.txt est respecté, aucune protection n’est contournée et les chiffres sont mesurés avant d’être publiés.

## Ce que Wesley a construit

Rien n’est encore livré. Wesley a rédigé un cahier des charges provisoire (brouillon à valider, première version pas encore acceptée). La version 1 est un outil Django avec un profil JSON par site, la pagination, la gestion de robots.txt, le nettoyage, l’historique des prix et l’export. La version 2 prévoit la recherche par objectif avec IA, les sites JavaScript (Crawl4AI ou Playwright) et une API ; la version 3, un usage multi-clients.

## Stack

Django. Prévus pour la version 2 (non construite) : Crawl4AI, Playwright.

## Statut

En préparation. Le code n’existe pas encore ; cette page passera à « en cours » quand il existera.

## Lien

Aucun lien de code ou de démo : il n’en existe pas encore.

