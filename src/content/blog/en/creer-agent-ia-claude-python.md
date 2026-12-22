---
title: "Build an AI Agent with Claude in Python: Step-by-Step Tutorial"
description: "A tool-using agent in Python with the Anthropic SDK: human approval before any action, a step limit, error handling and a test with no API call."
date: 2026-12-15
updated: 2026-12-19
tags: ["ai-agent", "claude-api", "python", "tool-use", "human-in-the-loop"]
language: en
translationKey: creer-agent-ia-claude-python
category: ia-automatisation
image: ../../../assets/images/blog/creer-agent-ia-claude-python/cover.webp
imageAlt: "Abstract illustration: a network of linked dots where one larger amber dot stands for the tool the agent calls"
draft: false
---

**An AI agent is a loop: you send the model a request and a list of tools, it asks to use one, your code runs it and sends the result back, until the model answers.** The model touches nothing directly. So safety, approval and limits belong in your code.

We build a small shop agent: it checks stock and can prepare an order, but **nothing is ordered without your approval**.

## How does an agent loop work?

<figure class="figure-wide">

![Agent loop: the model answers or asks for a tool; sensitive tools go through human approval in your code, your code runs the tool and returns the result or a refusal to the model, with a cap of eight turns](../../../assets/images/blog/creer-agent-ia-claude-python/agent-loop-en.svg)

<figcaption>The loop: while the model asks for a tool, your code runs it (or refuses) and sends the result back.</figcaption>

</figure>

According to the official documentation, the loop runs while the `stop_reason` is `tool_use` and ends on any other value, usually `end_turn`. Each pass appends the model's reply, then a message of tool results (`tool_result`), and calls the API again with the full history. This tutorial adds two things the official example does not show: a **step limit** and **human approval**.

## Which tool should you choose?

| Option | Choose it when |
|---|---|
| Hand-written loop with the API (this article) | You want to understand and control each action |
| SDK *tool runner* (beta) | You want to avoid writing the loop |
| [Claude Agent SDK](https://code.claude.com/docs/fr/agent-sdk/quickstart) | The agent works on files and a terminal |

And sometimes none: if the steps are always the same, a plain script is enough.

## What do you need to set up?

```bash
pip install anthropic
```

You need an Anthropic account and an API key in the `ANTHROPIC_API_KEY` environment variable. Never write it in the code. The API is pay-as-you-go.

<figure class="figure-wide">

![Terminal window: pip install anthropic, the API key set in the ANTHROPIC_API_KEY environment variable on macOS or Linux and on Windows PowerShell, then python agent.py](../../../assets/images/blog/creer-agent-ia-claude-python/01-terminal-setup-en.svg)

<figcaption>Setup in a terminal. The key lives in an environment variable, never in the code.</figcaption>

</figure>

## What is the complete code? (`agent.py`)

```python
"""A small shop agent: it checks stock and prepares orders,
but records none without human approval."""
import json

import anthropic

MODEL = "claude-opus-5-5"
MAX_TURNS = 8

SYSTEM = (
    "You help a shop manager. Check the stock before talking about availability. "
    "Never invent a product, a price or a quantity. Answer briefly."
)

STOCK = {"rice 25 kg": {"quantity": 4, "price": 17500}, "oil 5 L": {"quantity": 30, "price": 6000}}
ORDERS: list[dict] = []

def check_stock(product: str) -> dict:
    if product not in STOCK:
        raise KeyError(f"Unknown product. Products: {', '.join(STOCK)}")
    return STOCK[product]

def place_order(product: str, quantity: int) -> dict:
    check_stock(product)
    if quantity <= 0:
        raise ValueError("Quantity must be positive.")
    ORDERS.append({"product": product, "quantity": quantity})
    return {"recorded": True}

TOOLS = [
    {
        "name": "check_stock",
        "description": "Returns the quantity in stock and the price of a product.",
        "input_schema": {
            "type": "object",
            "properties": {"product": {"type": "string", "enum": list(STOCK)}},
            "required": ["product"],
        },
    },
    {
        "name": "place_order",
        "description": "Records a supplier order. The manager must approve it.",
        "input_schema": {
            "type": "object",
            "properties": {
                "product": {"type": "string", "enum": list(STOCK)},
                "quantity": {"type": "integer", "minimum": 1},
            },
            "required": ["product", "quantity"],
        },
    },
]

FUNCTIONS = {"check_stock": check_stock, "place_order": place_order}
NEEDS_APPROVAL = {"place_order"}

def ask_approval(name: str, arguments: dict) -> bool:
    answer = input(f"Allow {name} {arguments}? [y/N] ")
    return answer.strip().lower() == "y"

def run_tool(block, approve) -> dict:
    result = {"type": "tool_result", "tool_use_id": block.id}
    if block.name in NEEDS_APPROVAL and not approve(block.name, block.input):
        return {**result, "content": "Refused by the manager.", "is_error": True}
    try:
        value = FUNCTIONS[block.name](**block.input)
    except Exception as error:  # the error goes back to the model, which can adjust
        return {**result, "content": str(error), "is_error": True}
    return {**result, "content": json.dumps(value)}

def agent(client: anthropic.Anthropic, request: str, approve=ask_approval) -> str:
    messages = [{"role": "user", "content": request}]
    for _ in range(MAX_TURNS):
        response = client.messages.create(
            model=MODEL,
            max_tokens=4096,
            system=SYSTEM,
            tools=TOOLS,
            messages=messages,
        )
        if response.stop_reason == "refusal":
            return "The model refused the request."
        if response.stop_reason == "max_tokens":
            return "Reply cut off: raise max_tokens."
        messages.append({"role": "assistant", "content": response.content})
        calls = [b for b in response.content if b.type == "tool_use"]
        if not calls:
            return "".join(b.text for b in response.content if b.type == "text")
        # all results in a single message
        messages.append({"role": "user", "content": [run_tool(b, approve) for b in calls]})
    return "Stopped: too many steps."

if __name__ == "__main__":
    print(agent(anthropic.Anthropic(), "How many bags of rice are left? Order 10."))
```

<figure class="figure-wide">

![Diagram: when the model asks for a tool, check_stock runs directly and its result goes back to the model; place_order first asks the manager, and either the order is recorded or the answer Refused by the manager is sent back to the model as an error](../../../assets/images/blog/creer-agent-ia-claude-python/02-approval-gate-en.svg)

<figcaption>Which tools run on their own and which wait for a person, as written in the code of the article.</figcaption>

</figure>

## What are the six points that matter?

1. **The tool description** is what the model reads to choose. Write it like an instruction to a new colleague.
2. **The input schema** (`enum`, `minimum`) guides the model, but your functions still check the values: a negative quantity is still a valid integer for a schema that says nothing more.
3. **Several calls** can arrive in one reply: the documentation asks for a result for every call, in **a single** user message.
4. **Send back the whole reply** (`response.content`) in the history, not just the text.
5. **Approval lives in code**, not in the instruction. "Ask before ordering" written in the prompt is not a safeguard.
6. **A step limit** prevents an expensive runaway loop. The official example has none: adding one is on you.

## How do you test it without calling the API?

Replace the network with fake replies to check that a refusal really blocks the action and that an approval allows it (`test_agent.py`):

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

def test_manager_refuses():
    agent.ORDERS.clear()
    seen = []
    client = fake_client([
        reply([{"type": "tool_use", "id": "t1", "name": "place_order",
                "input": {"product": "rice 25 kg", "quantity": 10}}], "tool_use"),
        reply([{"type": "text", "text": "Order not placed."}], "end_turn"),
    ], seen)
    assert agent.agent(client, "Order 10 bags", approve=lambda *_: False) == "Order not placed."
    assert agent.ORDERS == []
    assert seen[1]["messages"][-1]["content"][0]["is_error"] is True

def test_manager_approves():
    agent.ORDERS.clear()
    seen = []
    client = fake_client([
        reply([{"type": "tool_use", "id": "t1", "name": "place_order",
                "input": {"product": "rice 25 kg", "quantity": 10}}], "tool_use"),
        reply([{"type": "text", "text": "Order placed."}], "end_turn"),
    ], seen)
    assert agent.agent(client, "Order 10 bags", approve=lambda *_: True) == "Order placed."
    assert agent.ORDERS == [{"product": "rice 25 kg", "quantity": 10}]
```

This test checks your loop, not the model's behaviour. For that, prepare a list of requests (including tricky ones) and replay it after every change.

### How was this code checked?
The French-named code and the two tests above were run on 19 December 2026 against a fake API (no real call): Python 3.12.10, anthropic 2.23.0, httpx2 2.18.1, pytest 9.2.0. Result: **2 tests passed** (manager refuses: no order recorded and the error goes back to the model; manager approves: order recorded). In this SDK version the HTTP layer is `httpx2`; with an older version the module may be named `httpx`: check with `pip show anthropic`. The English renaming shown here was not run separately, and **no real API call** was made, so the model's behaviour is untested.

<figure class="figure-wide">

![Two columns: the two tests that passed against a fake API on 19 December 2026 (manager refuses, manager approves) with the software versions, and what was not run (the English renaming, any real API call, the model’s behaviour)](../../../assets/images/blog/creer-agent-ia-claude-python/03-checks-en.svg)

<figcaption>What was verified, and what was not.</figcaption>

</figure>

## What should you do before putting it in a client's hands?

- Log every tool call, with its arguments and who approved it.
- Give each tool the minimum permissions.
- Treat any text coming from a customer, an email or the web as **data**, never as orders.
- Cap spending and watch `usage` in the responses.

## FAQ

### Can I build an AI agent for free?
Writing the code is free, but API calls are paid. Test the loop with fake replies, as above.

### Do I need a framework?
Not to understand it, nor for two or three tools.

### Which model should I use?
The example uses Claude Opus 5.5, the model in the official documentation. Cheaper models exist (Sonnet 5.5, Haiku 5.5): compare them on your own requests. See the [pricing](https://platform.claude.com/docs/en/about-claude/pricing).

### How do I connect the agent to WhatsApp?
See [WhatsApp AI assistant for small business](../assistant-ia-whatsapp-pme/).

## Want an agent for your business?

See the [services page](../../services/) or [get in touch](../../contact/).

## Sources

- Anthropic, [Build a tool-using agent](https://platform.claude.com/docs/en/agents-and-tools/tool-use/build-a-tool-using-agent) (Claude documentation), accessed 19 December 2026.
- Anthropic, [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls) (tool results, `is_error`, one result per call), accessed 19 December 2026.
- Anthropic, [Claude Agent SDK quickstart](https://code.claude.com/docs/fr/agent-sdk/quickstart) (French-language page), accessed 15 December 2026.
- Anthropic, [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), accessed 19 December 2026.
