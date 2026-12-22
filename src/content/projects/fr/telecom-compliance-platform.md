---
title: "Gestion des sites radioélectriques au Bénin"
description: "Application Django de suivi de la conformité de plus de 1 000 sites radioélectriques au Bénin : carte interactive, filtres, import Excel, historique."
date: 2026-12-15
tags: ["gestion des sites radioélectriques", "conformité télécom", "cartographie", "carte interactive", "Django"]
language: fr
translationKey: telecom-compliance-platform
status: delivered
pillar: backend
stack: ["Django", "PostgreSQL", "Leaflet", "GeoJSON"]
image: ../../../assets/images/projects/telecom-compliance-platform.svg
imageAlt: "Carte sombre abstraite avec des points colorés pour les sites et trois panneaux : statut de conformité, carte interactive et statistiques. Illustration anonymisée, sans vraie carte ni donnée client."
featured: false
draft: false
---

![Carte sombre abstraite avec des points colorés pour les sites et trois panneaux : statut de conformité, carte interactive et statistiques. Illustration anonymisée, sans vraie carte ni donnée client.](../../../assets/images/projects/telecom-compliance-platform.svg)

## Le problème

Le suivi de la conformité des sites radioélectriques se faisait dans des feuilles Excel. Un tableur dit combien de sites existent ; il montre mal où ils sont, ni lesquels sont à jour.

## Ce que j'ai construit

J'ai remplacé les feuilles de calcul par une application web, construite seul avec Django et PostgreSQL pour une organisation du secteur télécom au Bénin :

- **Statut de conformité par site**, visible d'un coup d'œil.
- **Carte interactive** (Leaflet, GeoJSON) avec des filtres, par exemple par statut.
- **Import des données** depuis Excel ou CSV, pour reprendre les anciennes feuilles.
- **Historique des contrôles** de chaque site : qui, quand, quel constat.
- **Statistiques** sur l'ensemble du parc.

Plus de 1 000 sites sont enregistrés dans l'application.

## Stack

Django, PostgreSQL, Leaflet, GeoJSON.

## Statut

Livré en 2024. Le client reste anonyme.

## Lien

Aucun lien : ce cas reste anonymisé. [Lire l'étude de cas](/fr/blog/etude-de-cas-cartographie-sites-telecoms/).
