---
title: "Ajouter un LLM à une application Django"
description: "Intégrer un grand modèle de langage (API Claude) dans Django en sécurité : couche de service, tâches en arrière-plan, délais, plafonds de coût, sortie non fiable, tests avec un faux client. À utiliser pour ajouter de l'IA à un projet Django."
date: 2026-12-19
tags: ["django", "llm", "api-claude"]
language: fr
translationKey: django-llm-integration
category: ia-automatisation
kind: skill
license: "CC BY 4.0 (texte), MIT (code)"
draft: false
---

Traiter le modèle comme un service externe lent, coûteux et faillible, dont la sortie est une entrée non fiable. Garder cette frontière en un seul endroit.

## Quand l'utiliser

- Un projet Django ajoute une fonction qui appelle un LLM : résumés, classification, extraction, discussion, assistant.

## Instructions

1. **Un seul module de service** (par exemple `ai/services.py`) est le seul code qui parle au fournisseur. Les vues et les tâches l'appellent ; elles n'importent pas le SDK.
2. **Configuration.** Lire la clé d'API dans l'environnement (le SDK officiel lit `ANTHROPIC_API_KEY` par défaut). Mettre le nom du modèle dans les réglages, pas dans le code, et consulter la liste actuelle des modèles dans la documentation du fournisseur avant de choisir.
3. **Appels.** Avec le SDK Python d'Anthropic : `client.messages.create(model=..., max_tokens=..., system=..., messages=[...])`. Toujours définir `max_tokens`, un `timeout` de requête et un nombre borné de nouvelles tentatives.
4. **Le travail lent quitte la requête.** Un appel qui peut durer plusieurs secondes passe en tâche d'arrière-plan (par exemple Celery), le résultat est stocké et la page l'interroge ou est notifiée. Utiliser le streaming quand l'utilisateur regarde la réponse s'afficher.
5. **Gérer les échecs.** Intercepter les erreurs de connexion, de limite de débit et de statut du SDK ; renvoyer un repli clair à l'utilisateur et journaliser l'identifiant de requête, pas tout le prompt.
6. **Contrôle des coûts et des abus.** Enregistrer `usage` (jetons d'entrée et de sortie) pour chaque appel, appliquer un quota ou une limite de débit par utilisateur et plafonner la taille de l'entrée. Envisager le cache de prompt pour un long préfixe répété.
7. **Traiter la sortie comme non fiable.** L'échapper dans les gabarits (jamais `|safe`), ne jamais la passer à `eval`, au shell ou à du SQL brut. Pour une sortie structurée, l'analyser et la valider avec un sérialiseur ou un schéma avant usage.
8. **Injection de prompt.** Garder les consignes dans `system`, et le texte de l'utilisateur ou des documents dans des données clairement délimitées. Donner aux outils le minimum de droits et exiger une confirmation pour les actions à effet de bord. Ne jamais mettre de secret dans le prompt.
9. **Vie privée.** N'envoyer que les champs dont la tâche a besoin. Décider de ce qui est stocké et pour combien de temps, et en informer les utilisateurs.
10. **Tests.** Injecter un faux client qui renvoie des réponses prédéfinies. L'intégration continue n'appelle jamais la vraie API. Tester les cas d'échec (délai dépassé, limite de débit, sortie mal formée).

## Pièges

- Les noms de modèles codés en dur vieillissent ; les garder dans la configuration.
- Un appel LLM bloquant dans une vue synchrone immobilise un worker pendant toute sa durée.
- Réessayer sans limite multiplie le coût pendant une panne.
- Journaliser les prompts complets peut stocker des données personnelles.
- Un modèle renvoie avec aplomb une sortie fausse ; concevoir la fonction pour qu'une mauvaise réponse soit visible et rattrapable.

## Sources

- Anthropic, Messages API : https://docs.anthropic.com/en/api/messages
- Anthropic, Client SDKs : https://docs.anthropic.com/en/api/client-sdks
- Anthropic, Errors : https://docs.anthropic.com/en/api/errors
- Anthropic, Rate limits : https://docs.anthropic.com/en/api/rate-limits
- Anthropic, Streaming : https://docs.anthropic.com/en/docs/build-with-claude/streaming
- Anthropic, Tool use : https://docs.anthropic.com/en/docs/build-with-claude/tool-use
- Anthropic, Prompt caching : https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching
- Anthropic, Models : https://docs.anthropic.com/en/docs/about-claude/models
- Celery, First steps with Django : https://docs.celeryq.dev/en/stable/django/first-steps-with-django.html
- OWASP, Top 10 for LLM applications : https://owasp.org/www-project-top-10-for-large-language-model-applications/
