---
title: "Cartographier plus de 1 000 sites télécoms : étude de cas WaveGuard"
description: "Comment une application web remplace des feuilles Excel pour suivre la conformité de plus de 1 000 sites télécoms : besoin, solution, méthode."
date: 2026-12-15
updated: 2026-12-19
tags: ["etude-de-cas", "cartographie", "django", "conformite", "telecoms"]
language: fr
translationKey: etude-de-cas-cartographie-sites-telecoms
image: ../../../assets/images/blog/etude-de-cas-cartographie-sites-telecoms/cover.webp
imageAlt: "Illustration abstraite : une carte schématique parsemée de nombreux points gris et de quelques points ambrés à vérifier"
draft: true
---

<!-- REMPLACER : image de couverture (cover.webp, illustration originale générée, aucune donnée réelle) par une capture autorisée de WaveGuard avec des données factices. Mettre à jour imageAlt. -->

<!--
ANONYMISATION : le client n'est pas nommé dans cet article (décision du projet). Ne pas ajouter son nom,
son logo, ses captures ou des chiffres non validés sans accord écrit à jour de son côté.
-->

**WaveGuard est une application web qui remplace des feuilles Excel pour suivre le statut de conformité de plus de 1 000 sites télécoms, avec une carte interactive et des statistiques.** Elle est en service depuis 2024 auprès d'un régulateur des communications électroniques. Cette étude de cas décrit le besoin, la démarche et ce que ce type de projet apporte à une autre organisation.

[À COMPLÉTER PAR WESLEY : confirmer ces chiffres (plus de 1 000 sites, en service depuis 2024), leur date, et préciser votre rôle exact : seul, en binôme ou en équipe. Mon profil indique un poste de développeur full stack d'avril à décembre 2024 sur ce projet.]

## En bref

| | |
|---|---|
| Contexte | Un régulateur des communications électroniques (non nommé) |
| Besoin | Suivre la conformité et l'emplacement des sites, auparavant dans des feuilles Excel |
| Solution | Application web : statut par site, carte interactive, statistiques |
| Volume | Plus de 1 000 sites |
| En service | Depuis 2024 |
| Mon rôle | [À COMPLÉTER PAR WESLEY] |
| Technologies | Django, PostgreSQL, Leaflet, GeoJSON (d'après ma fiche de présentation) [À COMPLÉTER PAR WESLEY : confirmer que vous pouvez les citer] |

## Quel était le problème ?

Le suivi se faisait dans des feuilles Excel. Une feuille dit combien de sites existent ; elle montre mal où ils sont, ni lesquels sont à jour.

[À COMPLÉTER PAR WESLEY : comment le suivi se faisait avant (fichiers, papier, courriers ?), qui en souffrait, ce que ça coûtait en temps ou en erreurs, un exemple concret sans donnée confidentielle.]

## Pourquoi une carte ?

Une liste dit combien de sites existent. Une carte montre **où** ils sont : on repère des zones, des doublons de saisie ou des coordonnées manifestement fausses, et l'on prépare les visites de terrain.

[À COMPLÉTER PAR WESLEY : les questions auxquelles les agents répondent avec la carte dans WaveGuard.]

## Quelle solution a été construite ?

WaveGuard donne à chaque site un statut de conformité, l'affiche sur une carte interactive et produit des statistiques.

[À COMPLÉTER PAR WESLEY : les écrans principaux et le parcours d'un agent, de l'ajout d'un site au constat de conformité. Une ou deux captures autorisées, avec des données factices.]

## Quelles difficultés dans ce type de projet ?

Dans les projets de cartographie, les difficultés courantes sont la qualité des coordonnées, l'affichage de nombreux points et les droits d'accès.

[À COMPLÉTER PAR WESLEY : deux ou trois difficultés réellement rencontrées sur WaveGuard. Pour chacune : le symptôme, la cause, la solution, ce que vous feriez autrement. Supprimer la phrase d'introduction si elle ne correspond pas.]

## Quel résultat ?

- Plus de 1 000 sites dans l'application (à confirmer).
- Utilisation depuis 2024 (à confirmer).

[À COMPLÉTER PAR WESLEY : un effet mesuré, par exemple le temps pour préparer un contrôle avant et après. Sans mesure, décrire ce qui est devenu possible, sans pourcentage.]

## Témoignage

[À COMPLÉTER PAR WESLEY : citation d'une personne, avec son accord écrit. Sinon, supprimer la section.]

## Ce que ce type de projet apporte à une autre organisation

La même structure sert dès qu'il faut suivre des lieux et leur état : agences d'un réseau, points de vente, forages, chantiers, équipements sur le terrain. La démarche :

<figure class="figure-wide">

![Méthode en quatre étapes pour suivre des lieux et leur état : définir la fiche, reprendre et nettoyer les données, afficher une carte avec des filtres, historiser les contrôles](../../../assets/images/blog/etude-de-cas-cartographie-sites-telecoms/method-fr.svg)

<figcaption>Quatre étapes pour passer d'un tableur à une carte de suivi.</figcaption>

</figure>

<!-- REMPLACER : schéma original générique (method-fr.svg) ; ne montre aucune donnée du client. -->

1. définir la fiche d'un lieu et ce que « conforme » veut dire ;
2. reprendre les données existantes et signaler les coordonnées douteuses ;
3. afficher la carte et les filtres utiles au quotidien ;
4. historiser les contrôles : qui, quand, quel constat.

## FAQ

### Peut-on importer un fichier Excel existant ?
En général oui, avec une étape de nettoyage : formats de coordonnées, doublons, noms de communes. [À COMPLÉTER PAR WESLEY : ce qui a été fait ici.]

### La carte fonctionne-t-elle avec une connexion faible ?
Cela dépend du fond de carte et du nombre de points. Il faut le tester dans les conditions réelles.

### Peut-on limiter l'accès selon les personnes ?
Oui, avec des rôles : consultation, saisie, validation, administration.

## Vous avez des sites à suivre ?

Voir la [page services](../../services/) ou [contactez-moi](../../contact/).

## Sources

Cet article décrit un projet de l'auteur : les faits viennent de la fiche de présentation de l'auteur (profil Upwork, consultée par l'équipe du site le 15 décembre 2026) et restent à confirmer par l'auteur. La méthode en quatre étapes est une démarche générale, sans source externe. Aucun chiffre ni fait externe n'est avancé.
