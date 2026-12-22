---
title: "Quantix : logiciel de stock et caisse hors ligne"
description: "Quantix, logiciel de gestion de stock et de caisse hors ligne pour commerces : stock en temps réel, codes-barres, marges, factures A4 ou ticket, inventaire."
date: 2026-12-15
tags: ["gestion de stock", "logiciel de caisse", "caisse hors ligne", "logiciel de gestion commerce", "Django"]
language: fr
translationKey: quantix
status: in-service
pillar: backend
stack: ["Django", "PostgreSQL", "Tailwind", "WeasyPrint"]
image: ../../../assets/images/projects/quantix.svg
imageAlt: "Schéma sombre d’une application de stock et de caisse : un graphique en barres des niveaux de stock, un ticket de caisse et deux petits panneaux pour les rôles et les formats de facture. Illustration."
featured: true
draft: false
---

![Schéma sombre d’une application de stock et de caisse : un graphique en barres des niveaux de stock, un ticket de caisse et deux petits panneaux pour les rôles et les formats de facture. Illustration.](../../../assets/images/projects/quantix.svg)

## Le problème

Un commerçant doit connaître son stock à tout moment, vendre et facturer sans jongler entre un cahier, un tableur et un logiciel de caisse. Et quand internet coupe, la vente ne doit pas s'arrêter.

## Ce que j'ai construit

J'ai construit le back end et l'application avec Django et PostgreSQL. Quantix réunit le stock et la caisse dans un seul outil :

- **Stock en temps réel** : chaque vente met le stock à jour, avec des alertes et l'historique de chaque mouvement.
- **Caisse hors ligne** : l'encaissement continue sans internet et se synchronise au retour de la connexion.
- **Codes-barres** pris en charge, pour vendre et inventorier plus vite.
- **Marges** calculées sur les produits vendus.
- **Factures A4 ou tickets 80 mm**, générés avec WeasyPrint.
- **Rôles d'utilisateurs** : chacun voit et fait ce qui correspond à sa fonction.
- **Inventaire physique et suivi des pertes**, pour repérer les écarts.
- **Rapports** exportables en Excel ou en PDF.

## Pour qui

Boutiques, petits commerces de détail et négoce qui veulent remplacer le cahier et les tableurs par un outil unique de gestion de stock et de caisse.

## Stack

Django, PostgreSQL, Tailwind, WeasyPrint.

## Statut

En service depuis janvier 2026 chez un commerçant.

## Lien

Pas de démo publique pour l'instant.
