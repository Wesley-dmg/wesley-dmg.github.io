---
title: "Agent IA, chatbot ou automatisation : lequel vous faut-il ?"
description: "Les différences expliquées simplement, un test en quatre questions, des exemples de PME, les coûts et les risques de chaque option."
date: 2026-12-19
updated: 2026-12-19
tags: ["agent-ia", "chatbot", "automatisation", "whatsapp", "pme"]
language: fr
translationKey: ai-agent-vs-chatbot-vs-automation
category: ia-automatisation
image: ../../../assets/images/blog/agent-chatbot-automation/cover.png
imageAlt: "Schéma en quatre niveaux d'autonomie : automatisation à étapes fixes, automatisation avec une étape LLM, chatbot, agent IA"
draft: false
---

**Une automatisation suit des étapes que vous avez écrites. Un chatbot converse avec une personne. Un agent IA reçoit un objectif et choisit lui-même les étapes et les outils pour l'atteindre.** Pour la plupart des PME, la bonne réponse commence par une automatisation simple, et n'ajoute de l'IA qu'aux endroits où il faut comprendre du texte libre.

<figure class="figure-wide">

![Schéma de l'autonomie croissante : automatisation à étapes fixes, automatisation avec une étape de modèle de langage, chatbot qui converse, agent IA qui choisit ses étapes et ses outils.](../../../assets/images/blog/agent-chatbot-automation/diagram.png)

<figcaption>Plus on va vers la droite, plus le système décide seul, et plus il faut de contrôles.</figcaption>

</figure>

## C'est quoi un agent IA ?

Anthropic distingue deux familles de systèmes construits avec des modèles de langage ([Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)) :

- les **workflows**, où le modèle et les outils suivent un chemin défini par le code ;
- les **agents**, où le modèle dirige lui-même son déroulement et son usage des outils.

Un agent peut donc chercher une commande, constater un retard, consulter le stock et préparer une réponse, sans que cet enchaînement ait été écrit à l'avance. Cette liberté fait sa force et son risque.

## Les trois options côte à côte

| | Automatisation | Chatbot | Agent IA |
|---|---|---|---|
| Qui décide des étapes | Vous, à l'avance | Le script ou le modèle, dans la conversation | Le modèle |
| Point de départ | Un événement ou une heure | Un message | Un objectif |
| Résultat | Toujours le même pour la même entrée | Une réponse | Une ou plusieurs actions |
| Coût par exécution | Très faible | Faible à moyen | Plus élevé, variable |
| Risque principal | Cesse de fonctionner si les données changent | Répond à côté ou invente | Fait une mauvaise action |
| Vérification | Facile | Relire des conversations | Tracer chaque action |

Les deux familles se combinent : un chatbot peut utiliser un LLM, déclencher une automatisation, ou être la porte d'entrée d'un agent.

## Quatre questions pour choisir

1. **Pouvez-vous écrire les étapes sur une feuille ?** Si oui, automatisez. Pas besoin d'agent.
2. **Une personne doit-elle poser des questions avec ses propres mots ?** Si oui, il faut une interface de conversation (chatbot).
3. **Les étapes changent-elles d'un cas à l'autre, d'une façon impossible à prévoir ?** C'est le seul cas qui justifie un agent.
4. **Que se passe-t-il en cas d'erreur ?** Si elle coûte cher ou ne se rattrape pas, un humain valide, quelle que soit la solution.

La recommandation d'Anthropic va dans ce sens : chercher la solution la plus simple et n'ajouter de la complexité que si nécessaire, car les systèmes agentiques échangent souvent du temps de réponse et de l'argent contre de meilleurs résultats.

<figure class="figure-wide">

![Quatre questions numérotées avec leur réponse : des étapes qu’on peut écrire sur une feuille mènent à l’automatisation ; des questions posées avec ses propres mots mènent à un chatbot ; des étapes imprévisibles sont le seul cas d’un agent ; une erreur coûteuse ou irréversible impose une validation humaine](../../../assets/images/blog/agent-chatbot-automation/01-four-questions-fr.svg)

<figcaption>Les quatre questions de l’article, sous forme de liste de contrôle.</figcaption>

</figure>

## Des exemples concrets

| Besoin | Solution | Pourquoi |
|---|---|---|
| Envoyer le récapitulatif des ventes chaque soir | Automatisation | Étapes fixes, aucune langue à comprendre |
| Répondre « Êtes-vous ouverts dimanche ? » | Chatbot simple, à menus | Questions peu nombreuses et connues |
| Répondre sur les produits à partir d'un catalogue | Chatbot avec LLM et recherche documentaire ([RAG](../rag-donnees-entreprise/)) | Formulations infinies, source fiable |
| Lire des factures de formats différents | Automatisation avec une étape LLM | Chemin fixe, lecture variable |
| Traiter une réclamation : vérifier commande, paiement, stock, proposer une solution | Agent, avec validation humaine | Le chemin dépend du dossier |

<figure class="figure-wide">

![Cinq besoins associés à une solution : récapitulatif des ventes, automatisation ; question sur les horaires, chatbot à menus ; questions sur un catalogue, chatbot avec un LLM et recherche documentaire ; factures de formats différents, automatisation avec une étape LLM ; une réclamation, un agent avec validation humaine](../../../assets/images/blog/agent-chatbot-automation/02-examples-fr.svg)

<figcaption>Cinq besoins courants et la solution la plus simple pour chacun.</figcaption>

</figure>

## Et sur WhatsApp ?

Deux points de la [politique de messagerie WhatsApp Business](https://whatsappbusiness.com/fr/policy/) (mise à jour le 23 septembre 2026) concernent tout projet :

- en dehors de la fenêtre de service de 24 heures, seuls des modèles de messages approuvés peuvent être envoyés ;
- une automatisation doit offrir une voie claire vers un humain.

Par ailleurs, les [conditions de la plateforme](https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform) ferment l'accès aux « fournisseurs d'IA » dont l'IA est le service principal, avec des exceptions selon les pays. Un assistant qui sert les clients de *votre* commerce n'est pas un assistant généraliste, mais faites vérifier votre cas avant de développer.

## Combien ça coûte ?

Comptez quatre postes : développement, abonnement ou hébergement, appels au modèle, et maintenance. Un agent consomme plus d'appels qu'une réponse unique, parce qu'il relit son contexte à chaque étape. Demandez toujours à un prestataire un **plafond de dépense** et un journal des actions. Voir [combien coûte un assistant IA](../prix-assistant-ia-logiciel-sur-mesure/).

## Comment démarrer sans se tromper

1. Choisissez un seul processus et mesurez le temps qu'il prend aujourd'hui.
2. Automatisez les étapes fixes.
3. Ajoutez le LLM là où il faut lire ou rédiger.
4. N'envisagez un agent que si des cas continuent d'échapper aux règles.

<figure class="figure-wide">

![Quatre étapes numérotées : choisir un processus et mesurer son temps, automatiser les étapes fixes, ajouter un modèle de langage là où il faut lire ou rédiger, n’envisager un agent que si des cas échappent aux règles](../../../assets/images/blog/agent-chatbot-automation/03-start-steps-fr.svg)

<figcaption>Commencer simple et n’ajouter de la complexité que si nécessaire.</figcaption>

</figure>

## FAQ

### ChatGPT ou Claude sont-ils des agents ?
Ce sont des assistants de conversation qui peuvent agir comme des agents lorsqu'on leur donne des outils et un objectif à mener sur plusieurs étapes.

### Un agent IA peut-il travailler sans surveillance ?
Techniquement oui, sur des tâches à faible risque. Pour un envoi à un client, un paiement ou une suppression, prévoyez une validation.

### L'automatisation classique est-elle dépassée ?
Non. Elle reste plus prévisible et moins chère partout où les règles sont claires.

### Un chatbot peut-il répondre en langues locales ?
Cela dépend du modèle et de la langue, et la qualité varie beaucoup. Testez avec de vraies phrases de vos clients avant de le promettre.

## Vous hésitez entre les trois ?

Décrivez votre processus via la page [contact](../../contact/) : je vous dirai laquelle suffit, y compris quand la réponse est « un simple script ».

## Sources

*Toutes les pages ci-dessous ont été consulté le 19 décembre 2026. Les conditions WhatsApp évoluent : relire le texte officiel (la version anglaise prévaut) avant de bâtir un projet dessus, d'autant que la restriction visant les fournisseurs d'IA est contestée dans l'Union européenne.*

- [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), Anthropic.
- [Politique de messagerie WhatsApp Business](https://whatsappbusiness.com/fr/policy/), WhatsApp (Meta).
- [Conditions de la plateforme WhatsApp Business](https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform), Meta.
