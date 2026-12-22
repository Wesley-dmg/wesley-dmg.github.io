---
title: "Combien coûte un assistant IA ou un logiciel sur mesure ?"
description: "Pourquoi les prix varient, ce qui compose la facture (développement, IA, messages, maintenance) et comment obtenir un devis comparable. Calcul inclus."
date: 2026-12-15
updated: 2026-12-19
tags: ["prix", "assistant-ia", "logiciel-sur-mesure", "devis", "cout-ia"]
language: fr
translationKey: prix-assistant-ia-logiciel-sur-mesure
category: ia-automatisation
image: ../../../assets/images/blog/prix-assistant-ia-logiciel-sur-mesure/cover.webp
imageAlt: "Illustration abstraite : quatre barres de hauteurs croissantes, la troisième en ambre, sur une ligne de base"
draft: false
---

**Il n'existe pas un prix, mais une facture en quatre lignes : le développement (payé une fois), l'usage des services (IA, messages), l'hébergement et la maintenance (payés chaque mois).** Le développement dépend surtout du nombre de fonctions, d'outils à connecter et d'exceptions à gérer. L'usage de l'IA, lui, se calcule : d'environ 1 à 54 $ par mois selon le modèle dans l'exemple ci-dessous.

<figure class="figure-wide">

![Quatre cartes : développement, payé une fois ; usage des services (IA et messages), selon le volume, d’environ 1 à 54 $ par mois dans l’exemple chiffré ; hébergement, payé chaque mois ; maintenance, payée chaque mois](../../../assets/images/blog/prix-assistant-ia-logiciel-sur-mesure/01-bill-four-lines-fr.svg)

<figcaption>Ce qu’un devis devrait contenir, ligne par ligne.</figcaption>

</figure>

## Pourquoi trouve-t-on des prix si différents ?

Les articles sur le sujet sont surtout publiés par des prestataires, avec des fourchettes très éloignées les unes des autres, et leur méthode de calcul n'est généralement pas donnée (voir les exemples en fin d'article). Ces chiffres ne sont pas « faux » ou « vrais » : ils ne désignent pas le même travail.

Avant de comparer deux montants, vérifiez qu'ils couvrent la même chose.

## Qu'est-ce qui fait monter le prix d'un développement ?

| Facteur | Moins cher | Plus cher |
|---|---|---|
| Fonctions | Une tâche précise | Plusieurs métiers (vente, stock, compta) |
| Données | Propres, au même endroit | Dispersées : papier, Excel, WhatsApp |
| Connexions | Aucune | Logiciel existant, paiement, facturation |
| Utilisateurs | Une équipe | Plusieurs sites, rôles et droits |
| Conditions | Toujours en ligne | Fonctionnement hors ligne |
| Exigence sur l'IA | Brouillons relus | Actions automatiques à contrôler et tester |

## Combien coûte l'usage de l'IA chaque mois ?

Les modèles se paient au volume de texte, mesuré en « jetons » (environ des morceaux de mots). Tarifs officiels de l'API Claude relevés le 19 décembre 2026, par million de jetons :

| Modèle | Entrée | Sortie |
|---|---|---|
| Claude Haiku 5.5 (requêtes jusqu'à 100 000 jetons) | 0,10 $ | 0,50 $ |
| Claude Sonnet 5.5 | 2 $ | 10 $ |
| Claude Opus 5.5 | 4 $ | 20 $ |

**Exemple de calcul** (hypothèses à remplacer par les vôtres) : 3 000 réponses par mois, chacune avec 3 000 jetons en entrée (question + extraits de vos documents) et 300 en sortie, soit 9 millions de jetons en entrée et 0,9 million en sortie.

| Modèle | Calcul | Total mensuel |
|---|---|---|
| Haiku 5.5 | 9 × 0,10 + 0,9 × 0,50 | 1,35 $ |
| Sonnet 5.5 | 9 × 2 + 0,9 × 10 | 27 $ |
| Opus 5.5 | 9 × 4 + 0,9 × 20 | 54 $ |

<figure class="figure-wide">

![Graphique en barres horizontales du coût mensuel d'usage de l'IA pour 3 000 réponses : Haiku 5.5 environ 1,35 $, Sonnet 5.5 27 $, Opus 5.5 54 $](../../../assets/images/blog/prix-assistant-ia-logiciel-sur-mesure/ai-cost-fr.svg)

<figcaption>Même volume, trois modèles : le choix du modèle pèse plus que le nombre de messages.</figcaption>

</figure>

La facture réelle sera plus élevée si le modèle réfléchit longuement avant de répondre (ce texte compte en sortie), si l'historique des conversations est long ou si l'agent fait plusieurs allers-retours par demande. Le bon réflexe : mesurer sur vos cent premières demandes, puis fixer un plafond de dépense. Le [lot de requêtes différées (Batch)](https://platform.claude.com/docs/en/about-claude/pricing) offre 50 % de réduction pour les traitements qui peuvent attendre.

## Et WhatsApp ?

Sur la plateforme WhatsApp Business, les messages envoyés par les clients sont gratuits. Depuis le 1er octobre 2026, chaque numéro dispose de 1 000 messages de service gratuits par mois ; au-delà, et pour les messages marketing ou utilitaires, Meta facture au message délivré selon le pays. Voir la [grille officielle](https://developers.facebook.com/docs/whatsapp/pricing) et notre article sur l'[assistant IA WhatsApp](../assistant-ia-whatsapp-pme/).

## Quels sont les coûts qu'on oublie ?

- **Nettoyer les données** avant de les utiliser.
- **Former** l'équipe et accompagner les premières semaines.
- **Corriger et faire évoluer** : un logiciel utilisé demande des changements.
- **Sauvegardes et sécurité.**
- **Sortir** : récupérer vos données et votre code si vous changez de prestataire.

## Sur mesure, abonnement ou rien ?

1. Si un logiciel du marché couvre l'essentiel, prenez l'abonnement. C'est presque toujours moins cher au départ.
2. Si vous changez toute votre organisation pour entrer dans l'outil, ou s'il vous manque la fonction qui compte, étudiez le sur mesure.
3. Si le problème est occasionnel, une feuille de calcul bien tenue suffit peut-être.

Comparez sur **trois ans** : développement + 36 × (abonnements + usage + hébergement + maintenance).

<figure class="figure-wide">

![La formule sur trois ans, développement plus 36 fois la somme des abonnements, de l’usage, de l’hébergement et de la maintenance, au-dessus de trois options : abonnement si un logiciel du marché couvre l’essentiel, sur mesure si l’organisation devrait changer ou si une fonction clé manque, feuille de calcul si le problème est occasionnel](../../../assets/images/blog/prix-assistant-ia-logiciel-sur-mesure/02-three-years-fr.svg)

<figcaption>Comment choisir, et comment comparer les options sur la même base.</figcaption>

</figure>

## Comment demander un devis comparable ?

Envoyez la même demande d'une page à chaque prestataire :

- le problème, avec un exemple concret ;
- qui utilisera l'outil et combien de fois par jour ;
- les outils actuels et les données disponibles ;
- ce qui doit absolument fonctionner dans la première version ;
- les contraintes (coupures internet, langue, téléphone ou ordinateur) ;
- ce que vous attendez après la livraison.

Exigez en retour : périmètre écrit, ce qui est exclu, délai, coûts mensuels, propriété du code et des données, durée de garantie.

<figure class="figure-wide">

![Deux listes : ce qu’il faut mettre dans une demande d’une page (problème, utilisateurs, outils et données actuels, première version, contraintes, attentes après livraison) et ce qu’il faut exiger en retour (périmètre écrit, exclusions, délai, coûts mensuels, propriété du code et des données, garantie)](../../../assets/images/blog/prix-assistant-ia-logiciel-sur-mesure/03-quote-brief-fr.svg)

<figcaption>La même demande pour tous rend les devis comparables.</figcaption>

</figure>

## FAQ

### Peut-on avoir un assistant IA gratuit ?
Les réponses automatiques simples de WhatsApp Business sont gratuites. Un assistant connecté à vos données a un coût.

### L'IA coûte-t-elle cher à faire tourner ?
Souvent moins que le développement et la maintenance à petit volume, comme le montre le calcul ci-dessus. Cela change avec de gros volumes ou des agents qui enchaînent les appels.

### Faut-il payer en plusieurs fois ?
C'est courant et sain : un versement au démarrage, puis à chaque étape livrée et testée.

### Comment réduire le prix ?
Réduisez la première version : une tâche, un utilisateur type, une mesure de succès.

## Parlons de votre projet

Décrivez votre besoin en quelques lignes, je vous dis ce qui est simple, ce qui est cher et ce qui peut attendre. Voir la [page services](../../services/) ou [contactez-moi](../../contact/).

## Sources

- Anthropic, [Pricing (documentation Claude)](https://platform.claude.com/docs/en/about-claude/pricing) : tarifs par million de jetons et remise Batch de 50 %, consultée le 19 décembre 2026.
- Meta for Developers, [Pricing on the WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/pricing), consultée le 19 décembre 2026.
- Exemples de fourchettes publiées par des prestataires, non reprises ici car leur méthode n'est pas donnée (consultées le 15 décembre 2026) : The Intelligence Academy, [coût d'un agent IA pour PME](https://www.the-intelligence-academy.com/blog/cout-agent-ia-pme-budget-roi) ; Kolonell, [coût d'un logiciel sur mesure en 2026](https://kolonell.com/fr/blog/combien-coute-logiciel-sur-mesure-2026).
