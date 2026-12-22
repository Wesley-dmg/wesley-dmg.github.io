---
title: "Créer un agent IA avec Claude en Python : tutoriel pas à pas"
description: "Un agent avec outils en Python et le SDK Anthropic : validation humaine avant toute action, limite d'étapes, gestion d'erreurs, test sans appeler l'API."
date: 2026-12-15
updated: 2026-12-19
tags: ["agent-ia", "claude-api", "python", "tool-use", "validation-humaine"]
language: fr
translationKey: creer-agent-ia-claude-python
category: ia-automatisation
image: ../../../assets/images/blog/creer-agent-ia-claude-python/cover.webp
imageAlt: "Illustration abstraite : un réseau de points reliés dont un, plus grand et ambré, représente l'outil appelé par l'agent"
draft: false
---

**Un agent IA est une boucle : vous envoyez une demande et une liste d'outils au modèle, il demande à en utiliser un, votre code l'exécute et lui renvoie le résultat, jusqu'à ce qu'il réponde.** Le modèle ne touche à rien directement. C'est donc dans votre code que se placent la sécurité, la validation et les limites.

Nous construisons un petit agent de boutique : il consulte le stock et peut préparer une commande, mais **rien n'est commandé sans votre accord**.

## Comment fonctionne la boucle d'un agent ?

<figure class="figure-wide">

![Boucle d'un agent : le modèle répond ou demande un outil ; les outils sensibles passent par une validation humaine dans votre code, qui exécute l'outil et renvoie le résultat ou un refus au modèle, avec une limite de huit tours](../../../assets/images/blog/creer-agent-ia-claude-python/agent-loop-fr.svg)

<figcaption>La boucle : tant que le modèle demande un outil, votre code exécute (ou refuse) et renvoie le résultat.</figcaption>

</figure>

Selon la documentation officielle, la boucle tourne tant que la raison d'arrêt (`stop_reason`) est `tool_use` et se termine avec une autre valeur, en général `end_turn`. Chaque tour ajoute la réponse du modèle puis un message de résultats d'outils (`tool_result`), et rappelle l'API avec tout l'historique. Ce tutoriel ajoute deux choses que l'exemple officiel ne montre pas : une **limite d'étapes** et une **validation humaine**.

## Quel outil choisir ?

| Option | À choisir quand |
|---|---|
| Boucle écrite à la main avec l'API (cet article) | Vous voulez comprendre et contrôler chaque action |
| *Tool runner* du SDK (bêta) | Vous voulez éviter d'écrire la boucle |
| [Claude Agent SDK](https://code.claude.com/docs/fr/agent-sdk/quickstart) | L'agent travaille sur des fichiers et un terminal |

Et parfois, aucun : si les étapes sont toujours les mêmes, un script suffit.

## Que faut-il préparer ?

```bash
pip install anthropic
```

Il faut un compte Anthropic et une clé API placée dans la variable d'environnement `ANTHROPIC_API_KEY`. Ne l'écrivez jamais dans le code. L'API est payante à l'usage.

<figure class="figure-wide">

![Fenêtre de terminal : pip install anthropic, la clé d’API placée dans la variable d’environnement ANTHROPIC_API_KEY sous macOS ou Linux et sous Windows PowerShell, puis python agent.py](../../../assets/images/blog/creer-agent-ia-claude-python/01-terminal-setup-fr.svg)

<figcaption>La préparation dans un terminal. La clé reste dans une variable d’environnement, jamais dans le code.</figcaption>

</figure>

## Quel est le code complet ? (`agent.py`)

```python
"""Un petit agent de boutique : il consulte le stock et prépare des commandes,
mais n'en enregistre aucune sans validation humaine."""
import json

import anthropic

MODEL = "claude-opus-5-5"
MAX_TOURS = 8

SYSTEM = (
    "Tu aides le gérant d'une boutique. Consulte le stock avant de parler de disponibilité. "
    "N'invente ni produit, ni prix, ni quantité. Réponds en français, brièvement."
)

STOCK = {"riz 25 kg": {"quantite": 4, "prix_fcfa": 17500}, "huile 5 L": {"quantite": 30, "prix_fcfa": 6000}}
COMMANDES: list[dict] = []

def consulter_stock(produit: str) -> dict:
    if produit not in STOCK:
        raise KeyError(f"Produit inconnu. Produits : {', '.join(STOCK)}")
    return STOCK[produit]

def commander(produit: str, quantite: int) -> dict:
    consulter_stock(produit)
    if quantite <= 0:
        raise ValueError("La quantité doit être positive.")
    COMMANDES.append({"produit": produit, "quantite": quantite})
    return {"enregistree": True}

TOOLS = [
    {
        "name": "consulter_stock",
        "description": "Donne la quantité en stock et le prix d'un produit.",
        "input_schema": {
            "type": "object",
            "properties": {"produit": {"type": "string", "enum": list(STOCK)}},
            "required": ["produit"],
        },
    },
    {
        "name": "commander",
        "description": "Enregistre une commande fournisseur. Le gérant doit donner son accord.",
        "input_schema": {
            "type": "object",
            "properties": {
                "produit": {"type": "string", "enum": list(STOCK)},
                "quantite": {"type": "integer", "minimum": 1},
            },
            "required": ["produit", "quantite"],
        },
    },
]

FONCTIONS = {"consulter_stock": consulter_stock, "commander": commander}
A_VALIDER = {"commander"}

def demander_accord(nom: str, arguments: dict) -> bool:
    reponse = input(f"Autoriser {nom} {arguments} ? [o/N] ")
    return reponse.strip().lower() == "o"

def executer(bloc, accord) -> dict:
    resultat = {"type": "tool_result", "tool_use_id": bloc.id}
    if bloc.name in A_VALIDER and not accord(bloc.name, bloc.input):
        return {**resultat, "content": "Refusé par le gérant.", "is_error": True}
    try:
        valeur = FONCTIONS[bloc.name](**bloc.input)
    except Exception as erreur:  # l'erreur retourne au modèle, qui peut corriger
        return {**resultat, "content": str(erreur), "is_error": True}
    return {**resultat, "content": json.dumps(valeur, ensure_ascii=False)}

def agent(client: anthropic.Anthropic, demande: str, accord=demander_accord) -> str:
    messages = [{"role": "user", "content": demande}]
    for _ in range(MAX_TOURS):
        reponse = client.messages.create(
            model=MODEL,
            max_tokens=4096,
            system=SYSTEM,
            tools=TOOLS,
            messages=messages,
        )
        if reponse.stop_reason == "refusal":
            return "La demande a été refusée par le modèle."
        if reponse.stop_reason == "max_tokens":
            return "Réponse tronquée : augmentez max_tokens."
        messages.append({"role": "assistant", "content": reponse.content})
        appels = [b for b in reponse.content if b.type == "tool_use"]
        if not appels:
            return "".join(b.text for b in reponse.content if b.type == "text")
        # tous les résultats dans un seul message
        messages.append({"role": "user", "content": [executer(b, accord) for b in appels]})
    return "Arrêt : trop d'étapes."

if __name__ == "__main__":
    print(agent(anthropic.Anthropic(), "Combien de sacs de riz reste-t-il ? Commandes-en 10."))
```

<figure class="figure-wide">

![Schéma : quand le modèle demande un outil, consulter_stock s’exécute directement et son résultat repart au modèle ; commander consulte d’abord le gérant, et soit la commande est enregistrée, soit la réponse « Refusé par le gérant » repart au modèle comme une erreur](../../../assets/images/blog/creer-agent-ia-claude-python/02-approval-gate-fr.svg)

<figcaption>Quels outils s’exécutent seuls et lesquels attendent une personne, tels qu’ils sont écrits dans le code de l’article.</figcaption>

</figure>

## Quels sont les six points qui comptent ?

1. **La description de l'outil** est ce que le modèle lit pour choisir. Écrivez-la comme une consigne à un nouveau collègue.
2. **Le schéma d'entrée** (`enum`, `minimum`) guide le modèle, mais vos fonctions vérifient quand même les valeurs : une quantité négative reste un entier valide pour un schéma qui ne dit rien de plus.
3. **Plusieurs appels** peuvent arriver dans une même réponse : la documentation demande un résultat pour chaque appel, dans **un seul** message utilisateur.
4. **Renvoyez la réponse entière** (`reponse.content`) dans l'historique, pas seulement le texte.
5. **La validation est dans le code**, pas dans la consigne. « Demande avant de commander » écrit dans le prompt n'est pas une protection.
6. **Une limite d'étapes** évite une boucle coûteuse. L'exemple officiel n'en met pas : c'est à vous de l'ajouter.

## Comment tester sans appeler l'API ?

On remplace le réseau par de fausses réponses pour vérifier qu'un refus empêche bien l'action et qu'un accord la permet (`test_agent.py`) :

```python
import json

import anthropic
import httpx2

import agent

def reply(content, stop):
    return {"id": "msg_1", "type": "message", "role": "assistant", "model": agent.MODEL,
            "content": content, "stop_reason": stop, "stop_sequence": None,
            "usage": {"input_tokens": 1, "output_tokens": 1}}

def fake_client(replies, seen):
    def handler(request):
        seen.append(json.loads(request.content))
        return httpx2.Response(200, json=replies.pop(0))
    return anthropic.Anthropic(api_key="test", http_client=anthropic.DefaultHttpxClient(
        transport=httpx2.MockTransport(handler)))

def test_refus_du_gerant():
    agent.COMMANDES.clear()
    seen = []
    client = fake_client([
        reply([{"type": "tool_use", "id": "t1", "name": "commander",
                "input": {"produit": "riz 25 kg", "quantite": 10}}], "tool_use"),
        reply([{"type": "text", "text": "Commande non passée."}], "end_turn"),
    ], seen)
    assert agent.agent(client, "Commande 10 sacs", accord=lambda *_: False) == "Commande non passée."
    assert agent.COMMANDES == []
    assert seen[1]["messages"][-1]["content"][0]["is_error"] is True

def test_accord_du_gerant():
    agent.COMMANDES.clear()
    seen = []
    client = fake_client([
        reply([{"type": "tool_use", "id": "t1", "name": "commander",
                "input": {"produit": "riz 25 kg", "quantite": 10}}], "tool_use"),
        reply([{"type": "text", "text": "Commande passée."}], "end_turn"),
    ], seen)
    assert agent.agent(client, "Commande 10 sacs", accord=lambda *_: True) == "Commande passée."
    assert agent.COMMANDES == [{"produit": "riz 25 kg", "quantite": 10}]
```

Ce test vérifie votre boucle, pas le comportement du modèle. Pour celui-ci, préparez une liste de demandes (dont des demandes piégées) et rejouez-la à chaque changement.

### Comment ce code a-t-il été vérifié ?
Le code et les deux tests ci-dessus ont été exécutés le 19 décembre 2026 avec une fausse API (aucun appel réel) : Python 3.12.10, anthropic 2.23.0, httpx2 2.18.1, pytest 9.2.0. Résultat : **2 tests réussis** (refus du gérant : aucune commande enregistrée et erreur renvoyée au modèle ; accord du gérant : commande enregistrée). Le SDK dans cette version s'appuie sur `httpx2` ; avec une version plus ancienne, le module peut s'appeler `httpx` : vérifiez avec `pip show anthropic`. **Aucun appel réel à l'API** n'a été fait : le comportement du modèle n'est pas testé.

<figure class="figure-wide">

![Deux colonnes : les deux tests réussis contre une fausse API le 19 décembre 2026 (refus du gérant, accord du gérant) avec les versions des logiciels, et ce qui n’a pas été exécuté (tout appel réel à l’API, le comportement du modèle)](../../../assets/images/blog/creer-agent-ia-claude-python/03-checks-fr.svg)

<figcaption>Ce qui a été vérifié, et ce qui ne l’a pas été.</figcaption>

</figure>

## Que faire avant de le mettre entre les mains d'un client ?

- Journaliser chaque appel d'outil, avec ses arguments et la personne qui a validé.
- Donner à chaque outil le minimum de droits.
- Traiter tout texte venant d'un client, d'un e-mail ou du web comme des **données**, jamais comme des ordres.
- Plafonner la dépense et suivre `usage` dans les réponses.

## FAQ

### Peut-on créer un agent IA gratuitement ?
Le code est libre à écrire, mais les appels à l'API sont payants. Testez la boucle avec de fausses réponses, comme ci-dessus.

### Faut-il un framework ?
Pas pour comprendre ni pour deux ou trois outils.

### Quel modèle utiliser ?
L'exemple utilise Claude Opus 5.5, le modèle de la documentation officielle. Des modèles moins chers existent (Sonnet 5.5, Haiku 5.5) : comparez-les sur vos propres demandes. Voir les [tarifs](https://platform.claude.com/docs/en/about-claude/pricing).

### Comment brancher l'agent sur WhatsApp ?
Voir [assistant IA sur WhatsApp pour une PME](../assistant-ia-whatsapp-pme/).

## Un agent pour votre activité ?

Voir la [page services](../../services/) ou [contactez-moi](../../contact/).

## Sources

- Anthropic, [Build a tool-using agent](https://platform.claude.com/docs/en/agents-and-tools/tool-use/build-a-tool-using-agent) (documentation Claude), consultée le 19 décembre 2026.
- Anthropic, [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls) (résultats d'outils, `is_error`, un résultat par appel), consultée le 19 décembre 2026.
- Anthropic, [Claude Agent SDK, démarrage](https://code.claude.com/docs/fr/agent-sdk/quickstart), consultée le 15 décembre 2026.
- Anthropic, [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), consultée le 19 décembre 2026.
