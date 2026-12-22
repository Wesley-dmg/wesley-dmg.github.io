---
title: "Assistant IA WhatsApp pour PME : que faire, et qui valide ?"
description: "Ce qu'un assistant IA WhatsApp peut faire pour une PME, ce qu'il ne décide pas seul, les règles et tarifs de Meta, et la validation humaine."
date: 2026-12-15
updated: 2026-12-19
tags: ["whatsapp-business", "assistant-ia", "validation-humaine", "pme", "chatbot"]
language: fr
translationKey: assistant-ia-whatsapp-pme
category: ia-automatisation
image: ../../../assets/images/blog/assistant-ia-whatsapp-pme/cover.webp
imageAlt: "Illustration abstraite : une bulle de message client, une réponse préparée par l'assistant entourée d'ambre avec une coche de validation, puis une autre bulle"
draft: false
---

Un assistant IA sur WhatsApp peut répondre aux questions répétitives, retrouver une information dans vos documents, qualifier une demande et préparer une réponse. Il ne devrait pas, seul, annoncer un prix non vérifié, accorder une remise, promettre un délai ou modifier une commande. La bonne organisation est simple : **l'IA prépare, une personne valide ce qui engage l'entreprise**.

*Règles et tarifs relevés sur les pages officielles de Meta (liste en fin d'article). Ils changent : relisez-les avant tout projet.*

## Qu'appelle-t-on un assistant IA sur WhatsApp ?

On confond souvent quatre choses :

| Solution | Ce qu'elle fait | Limite principale |
|---|---|---|
| Réponses automatiques de WhatsApp Business | Message d'accueil, message d'absence, réponses rapides | Ne comprend pas la question |
| Chatbot à menus | Guide le client par boutons et choix | Bloque dès qu'on sort du scénario |
| Agent IA proposé par Meta | Répond avec l'IA depuis l'écosystème Meta | Vous dépendez de ce que Meta permet de configurer |
| Assistant sur mesure via la plateforme WhatsApp Business | Répond à partir de vos données et agit dans vos outils, selon vos règles | Demande un développement et un suivi |

Si vos clients posent dix fois par jour la même question sur vos horaires, les outils gratuits de l'application suffisent. Le sur mesure se justifie quand la réponse dépend de **vos** données (stock, tarifs, dossier client) ou quand il faut agir (créer un devis, noter un rendez-vous).

## Que peut faire un assistant IA pour une PME ?

- **Répondre à partir de vos documents** : catalogue, tarifs, conditions, procédures. S'il ne trouve pas l'information, il doit le dire et passer la main.
- **Qualifier une demande** : quel produit, quelle quantité, quelle ville, quel délai souhaité.
- **Préparer un brouillon** : devis, confirmation de rendez-vous, réponse à une réclamation.
- **Trier** : distinguer une question simple, une commande et un problème urgent.
- **Résumer** une longue conversation pour la personne qui reprend le dossier.

## Que ne doit-il pas faire seul ?

Un modèle de langage peut se tromper avec aplomb. Demandez-vous ce que coûte l'erreur :

| Action | Risque si l'IA se trompe | Règle conseillée |
|---|---|---|
| Donner les horaires ou l'adresse | Faible | Envoi automatique |
| Indiquer un prix issu du catalogue | Moyen | Automatique seulement si le prix vient de la base, jamais de la « mémoire » du modèle |
| Promettre un délai de livraison | Élevé | Validation humaine |
| Accorder une remise, rembourser | Élevé | Validation humaine |
| Modifier ou annuler une commande | Élevé | Validation humaine |
| Réclamation, santé, litige | Très élevé | Transfert direct à une personne |

<figure class="figure-wide">

![Trois colonnes : ce qui peut partir automatiquement (horaires, adresse, un prix du catalogue issu de votre base), ce qui exige une validation humaine (date de livraison, remise ou remboursement, modification de commande) et ce qui va directement à une personne (réclamation, problème de santé, litige)](../../../assets/images/blog/assistant-ia-whatsapp-pme/01-three-lanes-fr.svg)

<figcaption>La règle du tableau ci-dessus, en trois voies.</figcaption>

</figure>

## Comment organiser la validation humaine ?

La validation n'est utile que si elle est rapide. Sinon, l'équipe l'abandonne.

<figure class="figure-wide">

![Schéma de flux : un message client est classé ; les questions simples et sourcées reçoivent une réponse automatique, les demandes qui engagent l'entreprise deviennent un brouillon avec ses sources montré à une personne qui envoie, corrige ou reprend la main, avec un message d'attente si personne ne répond à temps](../../../assets/images/blog/assistant-ia-whatsapp-pme/approval-flow-fr.svg)

<figcaption>Le chemin d'un message : réponse directe quand c'est sûr, brouillon validé par une personne quand ça engage.</figcaption>

</figure>

1. **Le client écrit.** L'assistant classe la demande.
2. **Demande simple et sourcée** : il répond, et la conversation reste consultable.
3. **Demande qui engage** : il rédige un brouillon et le met en attente. La personne voit la question, le brouillon **et les sources utilisées**, puis choisit : envoyer, corriger, ou reprendre la main.
4. **Silence de l'équipe** : au bout d'un délai que vous fixez, le client reçoit un message honnête (« Une personne vous répond avant 16 h »).
5. **Chaque correction est notée.** Ces corrections montrent ce qui manque dans vos documents.

Prévoyez aussi un interrupteur général pour couper les réponses automatiques, et un journal des actions.

Une bonne manière de démarrer est le **mode brouillon intégral** : pendant les premières semaines, rien ne part sans validation. Vous n'automatisez ensuite que les catégories où les brouillons sont acceptés presque toujours sans retouche.

## Comment cela se passe-t-il dans mon assistant Wassa ?

Wassa est un assistant IA avec validation humaine, en version MVP (décembre 2026). Il répond à partir des données de l'entreprise ; le patron approuve, modifie ou refuse la réponse en un geste, ou bascule en mode automatique ou en pause ; il accepte la saisie vocale et la lecture à voix haute ; il a d'abord été pensé pour WhatsApp.

## Quelles règles de WhatsApp faut-il respecter ?

- **Accord préalable** : vous ne pouvez contacter une personne que si elle vous a donné son numéro (ou son nom d'utilisateur) et accepté de recevoir vos messages.
- **Fenêtre de 24 heures** : un message ou un appel du client ouvre une fenêtre de 24 heures, renouvelée à chaque nouveau message. Dedans, vous répondez librement ; une fois fermée, seuls des modèles de message approuvés sont autorisés.
- **Accès à un humain** : l'automatisation est permise à condition d'offrir un moyen clair de joindre une personne (transfert dans la discussion, téléphone, e-mail, visite, formulaire).
- **Pas d'assistant généraliste** : les conditions de la plateforme (section 4.7) interdisent aux fournisseurs d'IA de l'utiliser pour distribuer un assistant généraliste quand c'est la fonction principale. Un assistant au service de **votre** activité est un autre cas, à vérifier avec le texte à jour.
- **Secteurs interdits ou encadrés** : armes, tabac, alcool, santé, jeux d'argent et d'autres sont interdits ou restreints.

<figure class="figure-wide">

![Schéma : un message ou un appel du client ouvre une fenêtre de 24 heures, renouvelée à chaque nouveau message, pendant laquelle vous répondez librement ; une fois fermée, seuls des modèles de message approuvés sont autorisés ; l’accord préalable est requis avant tout contact](../../../assets/images/blog/assistant-ia-whatsapp-pme/02-window-24h-fr.svg)

<figcaption>La règle des 24 heures de WhatsApp en une image. Relisez le texte actuel de Meta avant tout projet.</figcaption>

</figure>

## Combien coûtent les messages ?

Depuis le 1er juillet 2025, Meta facture la plateforme **par message délivré**, selon la catégorie et le pays du destinataire. Les messages envoyés par le client à l'entreprise ne sont pas facturés. Les messages de service (réponses dans la fenêtre de 24 heures) étaient gratuits jusqu'au 30 septembre 2026 ; depuis le 1er octobre 2026, chaque numéro dispose de 1 000 messages de service gratuits par mois, et le suivant est facturé. L'allocation ne se reporte pas d'un mois à l'autre.

Le Bénin n'a pas de ligne propre : il relève de la zone « Rest of Africa ». Consultez la [grille officielle](https://developers.facebook.com/docs/whatsapp/pricing) pour le tarif du moment.

À cela s'ajoutent l'usage du modèle d'IA, l'hébergement et la maintenance. Voir [combien coûte un assistant IA ou un logiciel sur mesure](../prix-assistant-ia-logiciel-sur-mesure/).

## Et les données de vos clients ?

Les conversations contiennent des noms, des numéros, parfois des adresses. Au minimum :

- dites au client qu'il parle à un assistant automatique ;
- ne collectez que ce qui sert la demande ;
- fixez une durée de conservation ;
- sachez quel fournisseur d'IA reçoit les messages et dans quelles conditions ;
- au Bénin, vérifiez vos obligations au titre du Code du numérique auprès de l'[APDP](https://apdp.bj/).

## Par où commencer ?

1. Relisez 50 à 100 conversations récentes et classez les questions.
2. Retenez les trois plus fréquentes et les moins risquées.
3. Mettez au propre les documents qui y répondent.
4. Lancez en mode brouillon.
5. Mesurez : part des brouillons envoyés sans retouche, temps de réponse, demandes transférées.

<figure class="figure-wide">

![Cinq étapes numérotées : relire les conversations récentes, retenir les trois questions les plus fréquentes et les moins risquées, mettre au propre les documents, lancer en mode brouillon, puis mesurer les brouillons envoyés sans retouche, le temps de réponse et les demandes transférées](../../../assets/images/blog/assistant-ia-whatsapp-pme/03-start-steps-fr.svg)

<figcaption>Un démarrage prudent en cinq étapes.</figcaption>

</figure>

## FAQ

### Peut-on créer un assistant IA WhatsApp gratuitement ?
L'application WhatsApp Business propose gratuitement des réponses automatiques simples. Un assistant qui lit vos données et agit dans vos outils a un coût de développement, d'hébergement et d'usage du modèle.

### L'assistant remplace-t-il un vendeur ou un secrétariat ?
Non. Il prend en charge la répétition et la préparation. Les cas sensibles, la négociation et les réclamations restent humains.

### Faut-il un nouveau numéro ?
Pas forcément. Cela dépend du mode de raccordement à la plateforme WhatsApp Business et de l'usage actuel du numéro. À vérifier au début du projet.

### L'IA peut-elle répondre en français et en langues locales ?
Le français est bien pris en charge par les grands modèles. Pour le fon, le yoruba ou d'autres langues, testez sur vos propres messages avant de promettre quoi que ce soit.

### Que se passe-t-il si l'assistant ne sait pas ?
Il doit le dire et transférer. Un assistant qui invente est pire qu'un message d'attente.

## Vous voulez essayer sur votre activité ?

Je conçois des assistants qui répondent à partir des données de l'entreprise, avec validation humaine. Voir la [page services](../../services/) ou [contactez-moi](../../contact/).

## Sources

Consultées le 15 décembre 2026, sauf mention contraire.

- WhatsApp Business (Meta), [Politique de messagerie WhatsApp Business](https://whatsappbusiness.com/fr/policy/), mise à jour du 23 septembre 2026.
- Meta, [Conditions de la plateforme WhatsApp Business](https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform), mise à jour du 23 septembre 2026.
- Meta for Developers, [Pricing on the WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/pricing) (tarification par message, allocation de 1 000 messages de service par numéro, zone « Rest of Africa », fenêtre de 24 heures), consultée le 19 décembre 2026.
- APDP Bénin, [site de l'autorité](https://apdp.bj/).
