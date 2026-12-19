---
title: "Build an MCP server in Python: tested example for Claude"
description: "Build, test and connect a small read-only MCP server in Python with the official SDK v2, plus the security checks to do before using real data."
date: 2026-12-19
updated: 2026-12-19
tags: ["mcp", "python", "claude-code", "ai-agents", "sqlite"]
language: en
translationKey: mcp-server-python
image: ../../../assets/images/blog/mcp-server-python/cover.png
imageAlt: "Diagram: Claude as MCP client talks over the MCP protocol to a Python server, which reads a SQLite database in read-only mode"
draft: true
---

**An MCP server is a small program that exposes functions from your software as tools an AI assistant can call.** With the official Python SDK you create an `MCPServer`, decorate ordinary functions with `@mcp.tool()`, and connect it to Claude. The code takes minutes; deciding what the model is allowed to do is the real work.

*Written 15 December 2026 for `mcp` 2.x, sources rechecked 19 December 2026.*

<!-- REMPLACER : replace this diagram with a screenshot of Claude calling the tool, once you have run the code. -->
<figure class="figure-wide">

![Diagram of the example: Claude, acting as the MCP client, calls tools over the MCP protocol on server.py, written with the official SDK, which queries a SQLite database through a read-only connection.](../../../assets/images/blog/mcp-server-python/diagram.png)

<figcaption>The example in one picture: the model never touches the database, only the two tools you expose.</figcaption>

</figure>

## What is MCP, in one paragraph?

The Model Context Protocol is an open standard for plugging tools and data into AI applications. A **server** offers *tools* (actions the model can call), *resources* (data it can read) and *prompts* (reusable templates). A **client**, such as Claude Code or Claude Desktop, connects to it. You write the server once, and any MCP client can use it.

## Why does older tutorial code fail?

Version 2 of the official SDK renamed `FastMCP` to `MCPServer`, and `from mcp.server.fastmcp import FastMCP` now raises `ModuleNotFoundError` ([migration guide](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/migration.md)). Many tutorials still show the old import.

There is also a separate package called [`fastmcp`](https://pypi.org/project/fastmcp/), maintained outside the official SDK, which keeps a `FastMCP` class. Both are usable. This article uses the official SDK; whichever you choose, pin the major version.

## Setup

Use Python 3.11 or later. The package metadata says 3.10+, but the repository README says 3.11+, so 3.11 avoids surprises.

```bash
uv init orders-mcp
cd orders-mcp
uv add "mcp[cli]>=2,<3"
uv add --dev pytest
```

## The server: two read-only tools over an orders database

The example is a shop's order table. Replace SQLite with your own database or internal API.

```python
# server.py
import logging
import sqlite3
from pathlib import Path

from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError

DB = Path(__file__).with_name("shop.db")
logging.basicConfig(level=logging.INFO)  # logs to stderr, never stdout
log = logging.getLogger("orders")

mcp = MCPServer("orders")


def init_db() -> None:
    """Create demo data on first run."""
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
    con = sqlite3.connect(f"{DB.as_uri()}?mode=ro", uri=True)  # read-only connection
    con.row_factory = sqlite3.Row
    try:
        return [dict(row) for row in con.execute(sql, params)]
    finally:
        con.close()


@mcp.tool()
def count_open_orders() -> int:
    """Count the orders that are not paid yet."""
    return query("SELECT COUNT(*) AS n FROM orders WHERE status = 'open'")[0]["n"]


@mcp.tool()
def list_orders(status: str, limit: int = 20) -> list[dict]:
    """List recent orders. status is 'open' or 'paid'. limit is at most 50."""
    if status not in {"open", "paid"}:
        raise ToolError("status must be 'open' or 'paid'")
    log.info("list_orders status=%s limit=%s", status, limit)
    return query(
        "SELECT id, customer, total, status FROM orders WHERE status = ? ORDER BY id DESC LIMIT ?",
        (status, max(1, min(limit, 50))),
    )


init_db()

if __name__ == "__main__":
    mcp.run()  # stdio transport by default
```

Four choices matter more than the decorator:

- **The docstring and type hints are the interface.** The model decides when to call a tool from them, so describe allowed values.
- **Never print to stdout.** On the stdio transport, stdout carries the protocol messages. Use `logging`.
- **Raise `ToolError` for mistakes the model can fix.** Its message is returned to the model. Other exceptions are reported as a generic failure ([error handling](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/servers/handling-errors.md)).
- **Limit everything.** Read-only connection, parameterised queries, a cap on rows.

## Test it before connecting any AI

The SDK's `Client` can talk to your server object in memory, with no subprocess and no port.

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

To click through the tools by hand, `uv run mcp dev server.py` opens the MCP Inspector.

## How do I connect it to Claude Code?

From the project folder, everything after `--` is the command Claude Code will start ([Claude Code MCP docs](https://code.claude.com/docs/en/mcp)):

```bash
claude mcp add --transport stdio orders -- uv run --directory /absolute/path/to/orders-mcp server.py
claude mcp list
```

Then ask: *"How many orders are still unpaid?"*

## How do I connect it to Claude Desktop?

```bash
uv run mcp install server.py
```

This writes the launch command into Claude Desktop's configuration file (on Windows, `%APPDATA%\Claude\claude_desktop_config.json`). Claude Desktop must already be installed, and you need to quit it completely and reopen it ([real host guide](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/get-started/real-host.md)).

## Local stdio or remote HTTP?

| | stdio | Streamable HTTP |
|---|---|---|
| Where it runs | On the user's machine | On your server |
| Good for | One developer, local data | A team, a SaaS product |
| Authentication | The machine's own | You must add it |

Start with stdio. To serve over HTTP, run `uv run mcp run server.py --transport streamable-http`, and do not expose it publicly without authentication. Claude Code's documentation marks the older SSE transport as deprecated.

## What should you check before using real data?

- **Who can call it?** A remote server needs authentication and per-user permissions.
- **Can the model change something?** Keep writes in separate tools, and require a human confirmation in your own application for anything that costs money or cannot be undone.
- **Can untrusted text reach the model?** An order note or a customer message may contain instructions aimed at the assistant. Treat tool output as data and give the server the least access possible.
- **Is personal data involved?** Return only the fields the question needs. What you return is sent to the model provider.
- **Can you audit it?** Log each call with its arguments, without secrets.

[TO COMPLETE BY WESLEY: run the code, paste the real output of `pytest`, add a screenshot of Claude calling the tool, and one error you actually hit. Until then this article makes no claim that the code ran with the real SDK.]

## FAQ

### Is MCP only for Claude?
No. It is an open protocol, and other AI applications support it too.

### Do I need an API key to build an MCP server?
No. The server calls no model. The client application brings the model.

### Should I use MCP or call the Claude API with tools directly?
Use direct tool use when the AI feature lives inside your own application. Use MCP when you want existing assistants to reach your software, or when several applications should share the same tools.

### Can I wrap an existing Django application?
Yes. The cleanest way is usually to have each tool call a small internal API or service function that already enforces your permissions, rather than querying the database directly.

## Want Claude connected to your software?

If you have a back end you would like an assistant to reach safely, [get in touch](../../contact/) and describe it in a few lines, without sensitive data. I will tell you plainly whether MCP is the right tool or a simpler integration is enough. For the direct API route, see [Claude API with Python](../claude-api-python/) and [add AI to an existing Django app](../add-ai-to-existing-django-app/).

[TO COMPLETE BY WESLEY: link to a public demo repository. Until one exists, do not present this as a past client project.]

## Sources

*All pages below accessed 19 December 2026.*

- [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk) and its [documentation](https://py.sdk.modelcontextprotocol.io/): README, [migration guide](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/migration.md), [testing](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/get-started/testing.md), [error handling](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/servers/handling-errors.md), [real host](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/get-started/real-host.md), Model Context Protocol project.
- [mcp](https://pypi.org/project/mcp/) and [fastmcp](https://pypi.org/project/fastmcp/), Python Package Index.
- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp), Claude Code documentation, Anthropic.
