---
title: "Le web scraping est-il légal ? RGPD, Bénin et bonnes pratiques"
description: "Le web scraping n'est ni interdit ni libre : ce que disent la CNIL, le CEPD et le Code du numérique du Bénin, et une liste de contrôle avant de collecter."
date: 2026-12-15
updated: 2026-12-19
tags: ["web-scraping", "rgpd", "code-du-numerique", "apdp", "donnees-personnelles"]
language: fr
translationKey: web-scraping-legal
image: ../../../assets/images/blog/web-scraping-legal/cover.webp
imageAlt: "Illustration abstraite : un tableau de données dont la ligne d'en-tête est cerclée d'ambre"
draft: true
---

<!-- REMPLACER : image de couverture (cover.webp, illustration originale générée) par une image de Wesley si souhaité. Mettre à jour imageAlt. -->

*Mis à jour le 19 décembre 2026. Cet article informe, il ne constitue pas un avis juridique.*

**Le web scraping (la collecte automatisée de pages web) n'est pas interdit en tant que tel.** Sa légalité dépend de quatre questions : quelles données vous collectez, comment vous y accédez, ce que le site autorise et ce que vous en faites. Collecter des prix publics de produits est un tout autre sujet que constituer un fichier de personnes à partir de leurs profils.

## Quelles sont les quatre questions à se poser ?

<figure class="figure-wide">

![Grille des quatre questions à se poser avant de collecter (quelles données, quel accès, ce que dit le site, quel usage), chacune avec un cas plus défendable en haut et un cas à risque en dessous](../../../assets/images/blog/web-scraping-legal/four-questions-fr.svg)

<figcaption>Quatre questions, deux situations : plus défendable en haut, à risque en bas.</figcaption>

</figure>

<!-- REMPLACER : schéma original généré (four-questions-fr.svg). -->

| Question | Situation plutôt défendable | Situation à risque |
|---|---|---|
| Quelles données ? | Prix, caractéristiques, horaires, données publiques non personnelles | Noms, contacts, profils, santé, opinions |
| Quel accès ? | Pages ouvertes sans compte, rythme modéré | Zone réservée, CAPTCHA ou blocage contourné |
| Que dit le site ? | `robots.txt` et conditions compatibles | Refus clair du scraping |
| Quel usage ? | Analyse interne, veille | Republication, revente, prospection de masse |

Une réponse à droite ne signifie pas toujours « illégal », mais elle demande un avis juridique avant de commencer.

## Données personnelles : public ne veut pas dire libre

Une information visible sur internet reste une donnée personnelle. La collecter, c'est la traiter, avec les obligations qui vont avec.

### Que dit le Code du numérique du Bénin ?

La protection des données figure au **Livre V** de la loi n° 2017-20 du 20 avril 2018. L'autorité de contrôle est l'[APDP](https://apdp.bj/). Points qui concernent directement un projet de collecte :

- **Champ d'application** (art. 381) : les responsables établis au Bénin, mais aussi ceux établis ailleurs lorsqu'ils proposent des biens ou services à des personnes au Bénin ou suivent leur comportement.
- **Licéité** (art. 383) : collecte loyale, transparente, non frauduleuse, pour une finalité précise, limitée à ce qui est nécessaire, avec une durée de conservation.
- **Consentement** (art. 389) : il rend le traitement légitime ; les exceptions sont énumérées (obligation légale, mission d'intérêt public, contrat, sauvegarde d'intérêts fondamentaux). La liste, dans la version consultée, est plus étroite que l'« intérêt légitime » du RGPD : ne transposez pas un raisonnement européen.
- **Données sensibles** (art. 394) : leur traitement est interdit, sauf exceptions.
- **Formalités** (art. 405 et 407) : déclaration préalable auprès de l'Autorité (ou registre tenu par une personne désignée) ; autorisation préalable pour certains traitements, par exemple l'interconnexion de fichiers ou le transfert vers un État tiers.
- **Information** (art. 416) : quand les données ne sont pas collectées auprès de la personne, elle doit en principe être informée, y compris de leur source.
- **Opposition** (art. 440) : la personne peut s'opposer, et sans avoir à se justifier en cas de prospection.
- **Sanctions** (art. 455 et 460) : sanction pécuniaire jusqu'à 50 millions de FCFA au premier manquement ; l'article 460 range parmi les infractions la collecte de données personnelles par un moyen frauduleux, déloyal ou illicite.

> Ces références viennent de la version publiée sur le site de l'APDP. La loi a été modifiée par la loi n° 2020-35 : **vérifiez le texte consolidé** avant d'agir.

### Que disent le RGPD et la CNIL en Europe ?

Dans sa fiche sur le moissonnage (publiée le 19 juin 2025), la CNIL indique que la collecte par moissonnage s'appuie généralement sur l'**intérêt légitime**, sous conditions et au cas par cas. Elle attend notamment :

- des critères de collecte définis à l'avance ;
- l'exclusion des données inutiles et la suppression de celles collectées par erreur ;
- l'exclusion des sites qui s'opposent clairement au moissonnage, par exemple avec `robots.txt` ou un CAPTCHA ;
- et, selon les cas, des garanties supplémentaires : liste de sites exclus, information publique, droit d'opposition préalable, pseudonymisation.

Le Comité européen de la protection des données (CEPD) a adopté le 7 juillet 2026 des lignes directrices 03/2026 sur le scraping dans le contexte de l'IA générative. Elles distinguent la collecte ciblée de l'exploration non ciblée et donnent du poids aux restrictions techniques mises en place par les sites. La consultation publique s'est close le 30 octobre 2026 ; la version définitive n'est pas attendue avant la fin de 2026 et peut encore changer.

**Un exemple de sanction.** En décembre 2024, la CNIL a infligé 240 000 euros d'amende à KASPR, éditeur d'une extension qui récupérait des coordonnées professionnelles sur LinkedIn, notamment de personnes qui avaient choisi d'en limiter la visibilité. Étaient aussi en cause la durée de conservation, l'information des personnes et le droit d'accès.

## Accès au système : la ligne à ne pas franchir

Contourner une authentification ou une protection n'est plus de la simple lecture de pages publiques.

- **Bénin** : l'article 507 du Code du numérique punit l'accès ou le maintien intentionnel et sans droit dans un système informatique ; les peines sont aggravées lorsque des données sont obtenues ou que des mesures de sécurité sont violées.
- **France** : les articles 323-1 et 323-3 du Code pénal répriment notamment l'accès frauduleux et l'extraction frauduleuse de données.

## Contenus et bases de données

Même sans donnée personnelle, un texte, une photo ou une base peuvent être protégés (droit d'auteur, droit du producteur de base de données en Europe). Les conditions d'utilisation d'un site peuvent aussi interdire la collecte. Recopier un catalogue pour le republier est bien plus risqué que relever quelques prix pour votre propre analyse.

## Que vaut `robots.txt` ?

C'est un fichier par lequel un site indique aux robots ce qu'ils peuvent parcourir. La norme (RFC 9309) précise qu'il **ne constitue pas une autorisation d'accès** : « autorisé » dans `robots.txt` ne règle ni les données personnelles ni le droit d'auteur. À l'inverse, un refus est un signal que la CNIL demande de respecter. Notre [démo Python](../web-scraping-python-exemple/) montre comment le lire automatiquement.

## Quelle liste de contrôle suivre avant de collecter ?

1. Écrire la finalité en une phrase.
2. Lister les champs collectés ; supprimer ceux qui ne servent pas.
3. Vérifier si une API, un export ou un jeu de données ouvert existe.
4. Lire les conditions d'utilisation et `robots.txt`, et garder une copie datée.
5. Ne pas contourner connexion, CAPTCHA ou blocage.
6. Limiter le rythme et identifier son robot.
7. S'il y a des données personnelles : base légale, formalités, information, durée, droit d'opposition.
8. Noter la source et la date de chaque donnée.
9. Demander un avis juridique en cas de doute, avant le premier lancement.

[À COMPLÉTER PAR WESLEY : faire relire les passages sur le Bénin par un juriste, et vérifier la version consolidée après la loi n° 2020-35.]

## FAQ

### Le web scraping est-il interdit ?
Non, pas en tant que technique. Ce sont les données, la méthode d'accès et l'usage qui peuvent le rendre illégal.

### Puis-je collecter des numéros de téléphone publics pour prospecter ?
C'est la situation la plus risquée : données personnelles, finalité commerciale, droit d'opposition. Ne le faites pas sans base légale claire et avis juridique.

### Une entreprise béninoise doit-elle se soucier du RGPD ?
Oui si elle cible ou suit des personnes situées dans l'Union européenne, en plus du Code du numérique.

### Respecter `robots.txt` suffit-il ?
Non. C'est nécessaire en pratique, pas suffisant.

### Qui est responsable : le client ou le prestataire ?
Cela dépend des rôles de chacun (qui décide de la finalité, qui exécute). Fixez-le par écrit dans le contrat.

## Besoin d'une collecte de données propre ?

Je cadre la demande avec vous (champs, sources, limites) avant d'écrire du code, et je refuse le contournement de protections. Voir la [page services](../../services/) ou [contactez-moi](../../contact/).

## Sources

- République du Bénin, [Code du numérique, loi n° 2017-20, version publiée par l'APDP (PDF)](https://archive.apdp.bj/wp-content/uploads/2019/04/CODE-DU-NUMERIQUE-DU-BENIN_2018-version-APDP.pdf), consulté le 15 décembre 2026.
- CNIL, [Intérêt légitime : focus sur la collecte par moissonnage](https://www.cnil.fr/fr/focus-interet-legitime-collecte-par-moissonnage), 19 juin 2025, consultée le 19 décembre 2026.
- CNIL, [Aspiration de données : sanction de 240 000 euros à l'encontre de la société KASPR](https://cnil.fr/fr/aspiration-de-donnees-sanction-de-240-000-euros-lencontre-de-la-societe-kaspr), consultée le 15 décembre 2026.
- CEPD, [Guidelines 03/2026 on web scraping in the context of generative AI](https://www.edpb.europa.eu/documents/guidelines/guidelines-032026-on-web-scraping-in-the-context-of-generative-ai_en), consultées le 19 décembre 2026.
- IETF, [RFC 9309, Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html), consultée le 15 décembre 2026.
- Donneespersonnelles.fr, [Cadre pénal des cyberattaques](https://www.donneespersonnelles.fr/cyberattaques-cadre-penal) : source secondaire, à vérifier sur Légifrance (consultée le 15 décembre 2026).
