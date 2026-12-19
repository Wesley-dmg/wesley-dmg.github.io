---
title: "Créer un serveur MCP en Python : exemple testé pour Claude"
description: "Construire, tester et brancher un petit serveur MCP en lecture seule avec le SDK officiel v2, et les contrôles de sécurité à faire avant de l'utiliser."
date: 2026-12-19
updated: 2026-12-19
tags: ["mcp", "python", "claude-code", "agents-ia", "sqlite"]
language: fr
translationKey: mcp-server-python
image: ../../../assets/images/blog/mcp-server-python/cover.png
imageAlt: "Schéma : Claude, client MCP, dialogue par le protocole MCP avec un serveur Python qui lit une base SQLite en lecture seule"
draft: true
---

**Un serveur MCP est un petit programme qui expose des fonctions de votre logiciel sous forme d'outils qu'un assistant IA peut appeler.** Avec le SDK Python officiel, vous créez un `MCPServer`, vous décorez des fonctions ordinaires avec `@mcp.tool()` et vous le branchez à Claude. Le code prend quelques minutes ; décider de ce que le modèle a le droit de faire est le vrai travail.

*Écrit le 15 décembre 2026 pour `mcp` 2.x, sources revérifiées le 19 décembre 2026.*

<!-- REMPLACER : remplacer ce schéma par une capture de Claude qui appelle l'outil, une fois le code exécuté. -->
<figure class="figure-wide">

![Schéma de l'exemple : Claude, qui joue le rôle de client MCP, appelle des outils par le protocole MCP sur server.py, écrit avec le SDK officiel, qui interroge une base SQLite par une connexion en lecture seule.](../../../assets/images/blog/mcp-server-python/diagram.png)

<figcaption>L'exemple en une image : le modèle ne touche jamais la base, seulement les deux outils que vous exposez.</figcaption>

</figure>

## Qu'est-ce que MCP, en un paragraphe ?

Le Model Context Protocol est un standard ouvert pour brancher des outils et des données à des applications d'IA. Un **serveur** propose des *outils* (actions que le modèle peut appeler), des *ressources* (données qu'il peut lire) et des *prompts* (modèles réutilisables). Un **client**, comme Claude Code ou Claude Desktop, s'y connecte. Vous écrivez le serveur une fois, et tout client MCP peut l'utiliser.

## Pourquoi le code des anciens tutoriels échoue-t-il ?

La version 2 du SDK officiel a renommé `FastMCP` en `MCPServer`, et `from mcp.server.fastmcp import FastMCP` provoque désormais une `ModuleNotFoundError` ([guide de migration](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/migration.md)). Beaucoup de tutoriels montrent encore l'ancien import.

Il existe aussi un paquet distinct, [`fastmcp`](https://pypi.org/project/fastmcp/), maintenu hors du SDK officiel, qui garde une classe `FastMCP`. Les deux sont utilisables. Cet article suit le SDK officiel ; quel que soit votre choix, épinglez la version majeure.

## Installation

Utilisez Python 3.11 ou plus. Les métadonnées du paquet annoncent 3.10 et plus, mais le README du dépôt dit 3.11 et plus : la 3.11 évite les surprises.

```bash
uv init orders-mcp
cd orders-mcp
uv add "mcp[cli]>=2,<3"
uv add --dev pytest
```

## Le serveur : deux outils en lecture seule sur une base de commandes

L'exemple est la table de commandes d'une boutique. Remplacez SQLite par votre base ou votre API interne.

```python
# server.py
import logging
import sqlite3
from pathlib import Path

from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError

DB = Path(__file__).with_name("shop.db")
logging.basicConfig(level=logging.INFO)  # journaux sur stderr, jamais sur stdout
log = logging.getLogger("orders")

mcp = MCPServer("orders")


def init_db() -> None:
    """Crée des données de démonstration au premier lancement."""
    if DB.exists():
        return
    con = sqlite3.connect(DB)
    with con:
        con.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT, total INTEGER, status TEXT)")
        con.executemany(
            "INSERT INTO orders (customer, total, status) VALUES (?, ?, ?)",
            [("Demo A", 25000, "open"), ("Demo B", 8000, "paid"), ("Demo C", 14500, "open")],
        )
    con.close()


def query(sql: str, params: tuple = ()) -> list[dict]:
    con = sqlite3.connect(f"{DB.as_uri()}?mode=ro", uri=True)  # connexion en lecture seule
    con.row_factory = sqlite3.Row
    try:
        return [dict(row) for row in con.execute(sql, params)]
    finally:
        con.close()


@mcp.tool()
def count_open_orders() -> int:
    """Compte les commandes pas encore payées."""
    return query("SELECT COUNT(*) AS n FROM orders WHERE status = 'open'")[0]["n"]


@mcp.tool()
def list_orders(status: str, limit: int = 20) -> list[dict]:
    """Liste les commandes récentes. status vaut 'open' ou 'paid'. limit vaut 50 au maximum."""
    if status not in {"open", "paid"}:
        raise ToolError("status doit valoir 'open' ou 'paid'")
    log.info("list_orders status=%s limit=%s", status, limit)
    return query(
        "SELECT id, customer, total, status FROM orders WHERE status = ? ORDER BY id DESC LIMIT ?",
        (status, max(1, min(limit, 50))),
    )


init_db()

if __name__ == "__main__":
    mcp.run()  # transport stdio par défaut
```

Quatre choix comptent plus que le décorateur :

- **La docstring et les annotations de type sont l'interface.** Le modèle décide quand appeler un outil d'après elles : décrivez les valeurs permises.
- **N'écrivez jamais sur stdout.** Avec le transport stdio, stdout transporte les messages du protocole. Utilisez `logging`.
- **Levez `ToolError` pour les erreurs que le modèle peut corriger.** Son message lui est renvoyé. Les autres exceptions sont signalées comme un échec générique ([gestion des erreurs](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/servers/handling-errors.md)).
- **Limitez tout.** Connexion en lecture seule, requêtes paramétrées, plafond de lignes.

## Comment le tester avant de brancher une IA ?

Le `Client` du SDK peut dialoguer avec votre objet serveur en mémoire, sans sous-processus ni port.

```python
# test_server.py
import pytest
from mcp import Client

from server import mcp


@pytest.fixture
def anyio_backend():
    return "asyncio"


@pytest.mark.anyio
async def test_count():
    async with Client(mcp, raise_exceptions=True) as client:
        result = await client.call_tool("count_open_orders", {})
        assert result.structured_content == {"result": 2}


@pytest.mark.anyio
async def test_bad_status_is_reported():
    async with Client(mcp) as client:
        result = await client.call_tool("list_orders", {"status": "deleted"})
        assert result.is_error
```

```bash
uv run pytest
```

Pour parcourir les outils à la main, `uv run mcp dev server.py` ouvre l'inspecteur MCP.

## Comment le brancher à Claude Code ?

Depuis le dossier du projet, tout ce qui suit `--` est la commande que Claude Code lancera ([documentation MCP de Claude Code](https://code.claude.com/docs/en/mcp)) :

```bash
claude mcp add --transport stdio orders -- uv run --directory /chemin/absolu/vers/orders-mcp server.py
claude mcp list
```

Demandez ensuite : *« Combien de commandes ne sont pas encore payées ? »*

## Comment le brancher à Claude Desktop ?

```bash
uv run mcp install server.py
```

Cette commande écrit la commande de lancement dans le fichier de configuration de Claude Desktop (sous Windows, `%APPDATA%\Claude\claude_desktop_config.json`). Claude Desktop doit déjà être installé, et il faut le quitter complètement puis le rouvrir ([guide du SDK](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/get-started/real-host.md)).

## stdio local ou HTTP distant ?

| | stdio | Streamable HTTP |
|---|---|---|
| Où il tourne | Sur la machine de l'utilisateur | Sur votre serveur |
| Convient pour | Un développeur, des données locales | Une équipe, un produit SaaS |
| Authentification | Celle de la machine | À ajouter par vous |

Commencez par stdio. Pour servir en HTTP, lancez `uv run mcp run server.py --transport streamable-http`, et ne l'exposez pas publiquement sans authentification. La documentation de Claude Code indique que l'ancien transport SSE est déprécié.

## Que vérifier avant d'utiliser de vraies données ?

- **Qui peut l'appeler ?** Un serveur distant exige une authentification et des droits par utilisateur.
- **Le modèle peut-il modifier quelque chose ?** Gardez les écritures dans des outils séparés, et exigez une confirmation humaine, dans votre application, pour tout ce qui coûte de l'argent ou ne se rattrape pas.
- **Du texte non fiable peut-il atteindre le modèle ?** Une note de commande ou un message client peut contenir des instructions visant l'assistant. Traitez la sortie des outils comme des données et donnez au serveur le moins d'accès possible.
- **Des données personnelles sont-elles en jeu ?** Ne renvoyez que les champs utiles à la question : ce que vous renvoyez est envoyé au fournisseur du modèle.
- **Peut-on auditer ?** Journalisez chaque appel avec ses arguments, sans secrets.

[À COMPLÉTER PAR WESLEY : exécuter le code, coller la vraie sortie de `pytest`, ajouter une capture de Claude qui appelle l'outil, et une erreur réellement rencontrée. Tant que ce n'est pas fait, cet article ne prétend pas que le code a tourné avec le vrai SDK.]

## FAQ

### MCP, c'est seulement pour Claude ?
Non. C'est un protocole ouvert, et d'autres applications d'IA le prennent aussi en charge.

### Faut-il une clé d'API pour construire un serveur MCP ?
Non. Le serveur n'appelle aucun modèle : c'est l'application cliente qui apporte le modèle.

### MCP ou appel direct de l'API Claude avec des outils ?
Utilisez l'appel direct quand la fonction d'IA vit dans votre propre application. Utilisez MCP quand vous voulez que des assistants existants atteignent votre logiciel, ou que plusieurs applications partagent les mêmes outils.

### Peut-on encapsuler une application Django existante ?
Oui. Le plus propre est en général que chaque outil appelle une petite API interne ou une fonction de service qui applique déjà vos permissions, plutôt que d'interroger la base directement.

## Vous voulez relier Claude à votre logiciel ?

Si vous avez un back end que vous voudriez rendre accessible à un assistant en toute sécurité, [contactez-moi](../../contact/) en le décrivant en quelques lignes, sans données sensibles : je vous dirai franchement si MCP est le bon outil ou si une intégration plus simple suffit. Pour la voie de l'API directe, voir [API Claude avec Python](../claude-api-python/) et [ajouter l'IA à une application Django](../add-ai-to-existing-django-app/).

[À COMPLÉTER PAR WESLEY : lien vers un dépôt de démonstration public. Tant qu'il n'existe pas, ne pas présenter cela comme un projet client réalisé.]

## Sources

*Toutes les pages ci-dessous ont été consultées le 19 décembre 2026.*

- [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk) et sa [documentation](https://py.sdk.modelcontextprotocol.io/) : README, [migration](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/migration.md), [tests](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/get-started/testing.md), [gestion des erreurs](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/servers/handling-errors.md), [hôte réel](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/get-started/real-host.md), projet Model Context Protocol.
- [mcp](https://pypi.org/project/mcp/) et [fastmcp](https://pypi.org/project/fastmcp/), Python Package Index.
- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp), documentation de Claude Code, Anthropic.
