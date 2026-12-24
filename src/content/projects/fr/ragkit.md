---
title: "ragkit : un assistant IA qui cite ses sources"
description: "ragkit, kit Python de RAG : il répond aux questions sur les documents d'une entreprise, cite ses sources et le dit quand l'information n'y est pas."
date: 2026-12-15
updated: 2026-12-24
tags: ["RAG", "assistant IA", "recherche hybride", "réponses avec sources", "FastAPI"]
language: fr
translationKey: ragkit
status: in-progress
pillar: ai
stack: ["Python", "FastAPI", "sentence-transformers", "ChromaDB", "Qdrant", "PostgreSQL + pgvector", "Groq", "JavaScript"]
image: ../../../assets/images/projects/ragkit-carte.webp
imageAlt: "Question posée à ragkit sur le prix d'un abonnement, réponse avec des renvois numérotés et début de la liste des sources."
summary:
  need: "Trouver vite une réponse fiable dans des tarifs, des conditions et des guides dispersés."
  solution: "Un assistant qui répond à partir de vos documents et montre chaque passage utilisé."
  result: "Démonstration fonctionnelle en local et environ 300 tests automatisés."
faq:
  - { question: "Qu'est-ce que ragkit ?", answer: "ragkit est un kit Python de RAG (génération augmentée par la recherche) créé par Wesley Domingo. Il répond à des questions sur les documents d'une entreprise et cite les passages utilisés." }
  - { question: "Que se passe-t-il quand la réponse n'est pas dans les documents ?", answer: "Si aucun passage n'est assez pertinent, ragkit répond qu'il n'a pas trouvé l'information, sans appeler le modèle d'IA." }
  - { question: "Quels fichiers peut-on ajouter ?", answer: "Du texte, des PDF, des fichiers Word, Excel et CSV. Les PDF scannés demandent une option de reconnaissance de texte." }
  - { question: "Peut-on l'utiliser sans écrire de Python ?", answer: "Oui. ragkit s'utilise comme module Python ou par une API HTTP, qu'un site ou une application écrits dans un autre langage peuvent appeler." }
featured: true
draft: false
---

<figure class="figure-wide">

![Page de ragkit : une question sur le prix d'un abonnement, la réponse avec des renvois numérotés, et les passages des documents affichés dessous.](../../../assets/images/projects/ragkit-reponse-sources.webp)

<figcaption>Une question, une réponse, ses sources. Les documents montrés sont ceux d'une entreprise fictive, Brightwave.</figcaption>
</figure>

## Le problème

Les réponses dont vos clients et votre équipe ont besoin sont dispersées : tarifs, conditions de retour, guides de dépannage. Un assistant IA n'aide que si l'on peut vérifier d'où vient sa réponse, et s'il sait dire « je n'ai pas trouvé ».

## Le parcours, en images

### 1. Vous posez votre question

Vous écrivez comme vous parlez. La recherche comprend le sens, repère les mots exacts et tolère les fautes de frappe.

![Accueil de ragkit : des exemples de questions à cliquer sur les documents d'une entreprise fictive.](../../../assets/images/projects/ragkit-question.webp)

### 2. La réponse arrive avec ses sources

Chaque numéro correspond à un passage de vos documents, affiché sous la réponse. Vous vérifiez en un coup d'œil.

![Liste des sources sous une réponse : le nom de chaque document et le passage exact, dont un tableau de prix.](../../../assets/images/projects/ragkit-sources.webp)

### 3. Vous continuez la conversation

« Et l'offre Plus ? » suffit : ragkit se souvient de la question précédente.

![Conversation avec ragkit : après une question sur l'offre Pro, la question courte « And how much is the Plus plan? » reçoit le bon prix.](../../../assets/images/projects/ragkit-question-de-suite.webp)

### 4. Hors sujet, il refuse au lieu d'inventer

Si aucun document ne parle du sujet, il le dit, sans même appeler le modèle d'IA.

![Question hors sujet sur la capitale de l'Australie : ragkit répond qu'il n'a pas trouvé l'information dans les documents.](../../../assets/images/projects/ragkit-refus.webp)

### 5. Vous ajoutez vos propres fichiers

Texte, PDF, Word, Excel ou CSV : ajoutez le fichier, puis interrogez-le aussitôt.

![Un fichier sur les livraisons vient d'être ajouté : ragkit répond que les commandes à Cotonou arrivent sous 24 à 48 heures et cite ce fichier.](../../../assets/images/projects/ragkit-fichier.webp)

### 6. Sur téléphone aussi

<figure class="figure-phones">

![Accueil de ragkit sur téléphone, avec les questions proposées.](../../../assets/images/projects/ragkit-telephone-accueil.webp)

![Réponse de ragkit sur téléphone : quatre étapes pour régler une erreur de thermostat, avec le renvoi vers la source.](../../../assets/images/projects/ragkit-telephone-reponse.webp)

</figure>

## Ce que j'ai construit

- **Recherche hybride** : par le sens et par mots-clés, dans une même recherche.
- **Un espace séparé par client** : les documents de l'un ne servent jamais à répondre à l'autre.
- **Des briques remplaçables** : le fournisseur d'IA et la base de données se changent sans tout réécrire.
- **Deux façons de l'utiliser** : comme module Python, ou par une API HTTP depuis un site ou une application existante.
- **Une page de démonstration** en HTML et JavaScript, sans bibliothèque.

## Comment ça marche

1. **Préparation** : vos documents sont découpés en passages, puis rangés dans une base qui retrouve le sens d'un texte.
2. **Recherche** : à chaque question, ragkit sélectionne les passages les plus proches.
3. **Décision** : rien d'assez pertinent, il refuse ; sinon, il transmet ces passages au modèle d'IA.
4. **Réponse** : le modèle rédige à partir de ces passages, avec les renvois vers les sources.

## Résultat

- **Environ 300 tests automatisés** protègent le kit à chaque évolution.
- **Recherche mesurée sur 80 questions** portant sur des documents fictifs : pour chaque question qui a une réponse, le bon document fait partie des passages retenus. Cette mesure porte sur la recherche seule, pas sur la rédaction des réponses.

## Pour qui

Une boutique ou un service client qui répond toujours aux mêmes questions, une équipe qui cherche dans sa documentation, ou une application à laquelle vous voulez ajouter un assistant.

## Stack

Python, FastAPI, sentence-transformers, ChromaDB, Qdrant, PostgreSQL avec pgvector, Groq et API compatibles OpenAI, JavaScript.

## Statut

En cours : la démonstration fonctionne en local, la mise en ligne est à venir. Aucun client ne l'utilise encore.
