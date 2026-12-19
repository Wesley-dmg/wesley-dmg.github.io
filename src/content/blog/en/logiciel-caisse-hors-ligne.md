---
title: "Offline POS Software: Keep Selling When the Internet Drops"
description: "How a point-of-sale app keeps selling without internet, avoids duplicate sales and wrong stock, and what to test before buying. Django and JS code."
date: 2026-12-15
updated: 2026-12-19
tags: ["point-of-sale", "offline-first", "inventory", "django", "benin"]
language: en
translationKey: logiciel-caisse-hors-ligne
image: ../../../assets/images/blog/logiciel-caisse-hors-ligne/cover.webp
imageAlt: "Abstract illustration: stacked sales rows, an amber till keypad and a wavy dotted line suggesting a connection that drops"
draft: true
---

<!-- REMPLACER : cover image (cover.webp, original illustration generated for the site) with a photo or screenshot from Wesley (the Quantix till with dummy data). Update imageAlt. -->

**A point-of-sale system survives outages if it follows one rule: the sale is written to the device first, then sent to the server when the connection returns.** Everything else is about avoiding three problems: losing a sale, counting it twice, and showing wrong stock.

## What does "offline mode" really mean?

| Level | During the outage | Enough for |
|---|---|---|
| None | Nothing works | A very reliable connection |
| Read-only | You can look up prices | Almost no shop |
| Queued sales | You sell, sending happens later | One shop, one till |
| Several tills on a local network | Tills share stock without internet | Several stations on one site |

Ask your vendor which level they offer, and how long it can last.

## Which problems must be solved?

<figure class="figure-wide">

![Diagram: an offline till gives each sale a unique ID and writes it to a local queue before showing 'paid'; once the connection returns it sends the sale to the server, which counts the same ID once, computes stock from movements and flags conflicts for a person](../../../assets/images/blog/logiciel-caisse-hors-ligne/sync-en.svg)

<figcaption>The journey of a sale: written on the device first, sent later, counted once.</figcaption>

</figure>

<!-- REMPLACER : original generated diagram (sync-en.svg). Wesley can swap in a diagram specific to Quantix once its offline behaviour is described. -->

### 1. Lose nothing
The sale must be written on the device **before** "paid" is shown. In a web app that means the browser's local database (IndexedDB) and a *service worker* that lets the app open without a network. A service worker requires HTTPS and a first visit while online.

Beware: the browser may clear a site's data when space runs short. You can request persistent storage (`navigator.storage.persist()`), with no guarantee it is granted. **The browser is not a backup**: sync as soon as you can.

### 2. Never count twice
The classic case: the server receives the sale, but the connection drops before the reply. The till resends. Without a safeguard, stock goes down twice.

The fix: the till creates a **unique ID** for each sale before any sending, and the server refuses to record the same ID twice. This is idempotency, which the IETF describes in a draft `Idempotency-Key` header.

### 3. Keep stock right
Do not send "4 bags left". Send "2 bags sold". The server computes stock from movements, so two tills do not overwrite each other. If two sellers sell the last item during an outage, stock goes negative: that is a true fact a person must resolve, not an error to hide.

## What does the code look like?

On the till (simplified, no authentication or CSRF token):

```javascript
const openDb = () => new Promise((ok, fail) => {
  const r = indexedDB.open("till", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("queue", { keyPath: "id" });
  r.onsuccess = () => ok(r.result);
  r.onerror = () => fail(r.error);
});

async function run(mode, action) {
  const db = await openDb();
  return new Promise((ok, fail) => {
    const tx = db.transaction("queue", mode);
    const req = action(tx.objectStore("queue"));
    tx.oncomplete = () => ok(req.result);
    tx.onerror = () => fail(tx.error);
  });
}

export async function sell(sale) {
  sale.id = crypto.randomUUID();             // created once
  sale.sold_at = new Date().toISOString();
  await run("readwrite", s => s.add(sale));  // device first
  sync();
  return sale;
}

export async function sync() {
  for (const sale of await run("readonly", s => s.getAll())) {
    if (sale.needs_review) continue;
    let response;
    try {
      response = await fetch("/api/sales/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sale),
      });
    } catch {
      return; // still offline: try again later
    }
    if (response.ok) {
      await run("readwrite", s => s.delete(sale.id));
    } else if (response.status === 400 || response.status === 409) {
      await run("readwrite", s => s.put({ ...sale, needs_review: true }));
    } else {
      return; // temporary error
    }
  }
}

window.addEventListener("online", sync);
```

Also call `sync()` at startup and at regular intervals: the `online` event does not guarantee the server is reachable, and the Background Synchronization API is not available in every browser.

On the server, with Django:

```python
class Sale(models.Model):
    id = models.UUIDField(primary_key=True)  # generated by the till
    till = models.CharField(max_length=50)
    total = models.PositiveIntegerField()    # whole currency units
    sold_at = models.DateTimeField()         # device clock
    received_at = models.DateTimeField(auto_now_add=True)


@transaction.atomic
def record_sale(data: dict) -> tuple[Sale, bool]:
    sale, created = Sale.objects.get_or_create(
        id=data["id"],
        defaults={"till": data["till"], "total": data["total"], "sold_at": data["sold_at"]},
    )
    if not created:
        if sale.total != data["total"]:
            raise Conflict(data["id"])     # return as a 409
        return sale, False                 # already received: stock unchanged
    StockMovement.objects.bulk_create(
        StockMovement(sale=sale, product_id=line["product"], quantity=-line["quantity"])
        for line in data["lines"]
    )
    return sale, True
```

`Conflict` is an ordinary exception and `StockMovement` links a sale, a product and a quantity. The server must also recheck prices and permissions: never trust the total the device sends.

Two details matter: a phone's clock can be wrong (also keep the time of receipt), and each device must be identifiable.

### How was this code checked?
The server logic was run on 15 December 2026 against SQLite: a repeated send is counted once and a conflict is detected. The Python syntax was checked. **The JavaScript was not executed** (Node was not available) and not tested in a browser.

[TO COMPLETE BY WESLEY: run the JavaScript in a browser with a real network cut, then describe here what was run and the result.]

## What should you test before buying?

1. Switch off Wi-Fi and mobile data, sell five items.
2. Close the app, restart the device, check the sales are still there.
3. Restore the connection, then cut it again during sending.
4. Count sales on the server: none lost, none duplicated.
5. Sell the same last item on two devices.
6. Ask what happens if the device is stolen before syncing.

## What about standardised invoices in Benin?

Taxpayers concerned must issue standardised invoices through the e-MECeF system of the tax administration (DGI) or compatible solutions. An offline till does not settle that obligation by itself. **Before buying, ask the DGI or your accountant what applies to your shop**, including during an outage. My source on this point is a private vendor, not confirmed with the DGI.

## What did Quantix teach me?

Quantix is my stock and till software for shops (May 2026): live stock, alerts, movement history, margins, till, A4 invoices or 80 mm receipts, roles. According to my Upwork profile: 300+ validated orders, at least 5 users, close to 5 hours saved per user per week. My LinkedIn presentation describes it as designed to withstand internet outages.

[TO COMPLETE BY WESLEY:
- how Quantix really works offline (web, desktop or mobile app; local database; sending method). Remove anything in this article that contradicts your solution, and do not imply the code above is Quantix's;
- one real outage or bug, its cause and its fix;
- confirm the figures above (date, and how the hours saved were measured);
- a screenshot with dummy data.]

## FAQ

### Can a shop run a whole day without internet?
Yes, if products and prices are already on the device and storage is sufficient. Test with your real volume.

### Does mobile money work offline?
Payment confirmation depends on the operator's network, not your software. Mark "paid" only on verified proof.

### Do I need a computer?
Not necessarily: a tablet or phone may do. Receipt printing needs compatible hardware, to be checked.

### Isn't Excel enough?
For a very small volume, sometimes. As soon as several people sell and stock matters, typing errors and multiple versions get expensive.

## Does your shop need to keep selling when the network fails?

See the [services page](../../services/) or [get in touch](../../contact/).

## Sources

Accessed 15 December 2026.

- MDN Web Docs (Mozilla), [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API).
- MDN Web Docs, [IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API).
- MDN Web Docs, [Storage quotas and eviction criteria](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria).
- MDN Web Docs, [Background Synchronization API](https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API).
- IETF, [The Idempotency-Key HTTP Header Field](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/) (draft, not final).
- EDICOM, [Standardised invoicing in Benin](https://edicomgroup.com/blog/electronic-invoicing-benin-facture-normalisee): private source, to confirm with the [DGI](https://www.impots.bj/).
