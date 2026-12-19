---
title: "Logiciel de caisse hors ligne : vendre quand internet coupe"
description: "Comment une caisse continue de vendre sans internet, évite les ventes en double et les stocks faux, et ce qu'il faut tester avant d'acheter. Code inclus."
date: 2026-12-15
updated: 2026-12-19
tags: ["logiciel-de-caisse", "hors-ligne", "gestion-de-stock", "django", "benin"]
language: fr
translationKey: logiciel-caisse-hors-ligne
image: ../../../assets/images/blog/logiciel-caisse-hors-ligne/cover.webp
imageAlt: "Illustration abstraite : des lignes de ventes empilées, un clavier de caisse ambré et une ligne pointillée ondulée qui évoque la connexion qui coupe"
draft: true
---

<!-- REMPLACER : image de couverture (cover.webp, illustration originale générée) par une photo ou une capture de Wesley (caisse de Quantix avec des données factices). Mettre à jour imageAlt. -->

**Un logiciel de caisse résiste aux coupures s'il respecte une règle : la vente est d'abord enregistrée sur l'appareil, puis envoyée au serveur quand la connexion revient.** Le reste consiste à éviter trois problèmes : perdre une vente, la compter deux fois et afficher un stock faux.

## « Mode hors ligne » : de quoi parle-t-on ?

| Niveau | Pendant la coupure | Suffisant pour |
|---|---|---|
| Aucun | Plus rien ne fonctionne | Connexion très fiable |
| Lecture seule | On consulte les prix | Presque aucun commerce |
| Vente en attente | On vend, l'envoi se fait plus tard | Une boutique, une caisse |
| Plusieurs caisses en réseau local | Les caisses partagent le stock sans internet | Plusieurs postes sur un même site |

Demandez à votre fournisseur quel niveau il propose, et combien de temps il peut tenir.

## Quels problèmes faut-il résoudre ?

<figure class="figure-wide">

![Schéma : une caisse hors ligne donne un identifiant unique à chaque vente et l'écrit dans une file locale avant d'afficher « payé » ; la connexion revenue, elle l'envoie au serveur, qui compte une seule fois un même identifiant, calcule le stock à partir des mouvements et signale les conflits à une personne](../../../assets/images/blog/logiciel-caisse-hors-ligne/sync-fr.svg)

<figcaption>Le trajet d'une vente : écrite sur l'appareil d'abord, envoyée ensuite, comptée une seule fois.</figcaption>

</figure>

<!-- REMPLACER : schéma original généré (sync-fr.svg). Wesley peut le remplacer par un schéma propre à Quantix une fois son fonctionnement hors ligne décrit. -->

### 1. Ne rien perdre
La vente doit être écrite sur l'appareil **avant** d'afficher « payé ». Dans une application web, cela passe par une base locale du navigateur (IndexedDB) et un *service worker* qui permet à l'application de s'ouvrir sans réseau. Celui-ci exige HTTPS et une première visite en ligne.

Attention : le navigateur peut effacer les données d'un site quand l'espace manque. On peut demander un stockage persistant (`navigator.storage.persist()`), sans garantie d'obtenir l'accord. **Le navigateur n'est pas une sauvegarde** : synchronisez dès que possible.

### 2. Ne pas compter deux fois
Cas classique : le serveur reçoit la vente, mais la connexion tombe avant la réponse. La caisse renvoie. Sans précaution, le stock baisse deux fois.

La solution : la caisse crée un **identifiant unique** pour chaque vente avant tout envoi, et le serveur refuse d'enregistrer deux fois le même. C'est le principe de l'idempotence, que l'IETF décrit dans un brouillon d'en-tête `Idempotency-Key`.

### 3. Garder un stock juste
N'envoyez pas « il reste 4 sacs ». Envoyez « 2 sacs vendus ». Le serveur calcule le stock à partir des mouvements, et deux caisses ne s'écrasent pas. Si deux vendeurs vendent le dernier article pendant une coupure, le stock devient négatif : c'est une information vraie qu'une personne doit traiter, pas une erreur à masquer.

## À quoi ressemble le code ?

Sur la caisse (simplifié, sans authentification ni jeton CSRF) :

```javascript
const ouvrir = () => new Promise((ok, ko) => {
  const r = indexedDB.open("caisse", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("attente", { keyPath: "id" });
  r.onsuccess = () => ok(r.result);
  r.onerror = () => ko(r.error);
});

async function faire(mode, action) {
  const db = await ouvrir();
  return new Promise((ok, ko) => {
    const tx = db.transaction("attente", mode);
    const req = action(tx.objectStore("attente"));
    tx.oncomplete = () => ok(req.result);
    tx.onerror = () => ko(tx.error);
  });
}

export async function vendre(vente) {
  vente.id = crypto.randomUUID();            // créé une seule fois
  vente.vendu_le = new Date().toISOString();
  await faire("readwrite", s => s.add(vente)); // d'abord sur l'appareil
  synchroniser();
  return vente;
}

export async function synchroniser() {
  for (const vente of await faire("readonly", s => s.getAll())) {
    if (vente.a_verifier) continue;
    let reponse;
    try {
      reponse = await fetch("/api/ventes/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(vente),
      });
    } catch {
      return; // toujours hors ligne : on réessaiera
    }
    if (reponse.ok) {
      await faire("readwrite", s => s.delete(vente.id));
    } else if (reponse.status === 400 || reponse.status === 409) {
      await faire("readwrite", s => s.put({ ...vente, a_verifier: true }));
    } else {
      return; // erreur temporaire
    }
  }
}

window.addEventListener("online", synchroniser);
```

Appelez aussi `synchroniser()` au démarrage et à intervalle régulier : l'événement `online` ne garantit pas que le serveur est joignable, et l'API de synchronisation en arrière-plan n'est pas disponible dans tous les navigateurs.

Côté serveur, avec Django :

```python
class Vente(models.Model):
    id = models.UUIDField(primary_key=True)  # généré par la caisse
    caisse = models.CharField(max_length=50)
    total = models.PositiveIntegerField()    # FCFA
    vendu_le = models.DateTimeField()        # heure de l'appareil
    recu_le = models.DateTimeField(auto_now_add=True)


@transaction.atomic
def enregistrer_vente(data: dict) -> tuple[Vente, bool]:
    vente, creee = Vente.objects.get_or_create(
        id=data["id"],
        defaults={"caisse": data["caisse"], "total": data["total"], "vendu_le": data["vendu_le"]},
    )
    if not creee:
        if vente.total != data["total"]:
            raise Conflit(data["id"])      # à renvoyer en 409
        return vente, False                # déjà reçue : stock inchangé
    MouvementStock.objects.bulk_create(
        MouvementStock(vente=vente, produit_id=l["produit"], quantite=-l["quantite"])
        for l in data["lignes"]
    )
    return vente, True
```

`Conflit` est une exception ordinaire et `MouvementStock` relie une vente, un produit et une quantité. Le serveur doit aussi revérifier les prix et les droits : ne faites jamais confiance au total envoyé par l'appareil.

Deux détails qui comptent : l'horloge d'un téléphone peut être fausse (gardez aussi l'heure de réception), et chaque appareil doit être identifié.

### Comment ce code a-t-il été vérifié ?
La logique serveur a été exécutée le 15 décembre 2026 sur SQLite : un envoi répété est compté une fois et un conflit est détecté. La syntaxe Python a été vérifiée. **Le JavaScript n'a pas été exécuté** (Node absent) ni testé dans un navigateur.

[À COMPLÉTER PAR WESLEY : exécuter le JavaScript dans un navigateur (coupure réelle du réseau), puis décrire ici ce qui a été lancé et le résultat.]

## Que tester avant d'acheter ?

1. Coupez le Wi-Fi et les données, vendez cinq articles.
2. Fermez l'application, redémarrez l'appareil, vérifiez que les ventes sont là.
3. Rétablissez la connexion en la coupant à nouveau pendant l'envoi.
4. Comptez les ventes côté serveur : aucune perdue, aucune en double.
5. Vendez le même dernier article sur deux appareils.
6. Demandez ce qui se passe si l'appareil est volé avant la synchronisation.

## Et la facture normalisée au Bénin ?

Les contribuables concernés doivent émettre des factures normalisées, via le système e-MECeF de la direction générale des impôts (DGI) ou des solutions qui y sont raccordées. Un logiciel de caisse hors ligne ne règle pas à lui seul cette obligation. **Avant d'acheter, demandez à la DGI ou à votre comptable ce qui s'applique à votre commerce**, y compris pendant une coupure. Ma source sur ce point est un éditeur privé, non confirmé auprès de la DGI.

## Ce que Quantix m'a appris

Quantix est mon logiciel de stock et de caisse pour commerces (mai 2026) : stock en temps réel, alertes, historique des mouvements, marges, caisse, factures A4 ou tickets 80 mm, rôles. D'après mon profil Upwork : plus de 300 commandes validées, au moins 5 utilisateurs, près de 5 heures gagnées par utilisateur et par semaine. Ma présentation LinkedIn le décrit comme conçu pour tenir aux coupures d'internet.

[À COMPLÉTER PAR WESLEY :
- comment Quantix fonctionne réellement hors ligne (application web, bureau ou mobile ; base locale ; méthode d'envoi). Retirer du reste de l'article tout ce qui contredirait votre solution, et ne pas laisser croire que le code ci-dessus est celui de Quantix ;
- une panne ou un bug réel, sa cause et sa correction ;
- confirmer les chiffres ci-dessus (date et méthode de mesure pour les heures gagnées) ;
- une capture avec des données factices.]

## FAQ

### Peut-on tenir une journée entière sans internet ?
Oui, si les produits et les prix sont déjà sur l'appareil et que l'espace suffit. Testez avec votre volume réel.

### Les paiements mobile money marchent-ils hors ligne ?
La confirmation du paiement dépend du réseau de l'opérateur, qui n'est pas celui de votre logiciel. Ne marquez « payé » que sur une preuve vérifiée.

### Faut-il un ordinateur ?
Pas forcément : une tablette ou un téléphone peut suffire. L'impression de tickets demande un matériel compatible à vérifier.

### Excel ne suffit-il pas ?
Pour un très petit volume, parfois. Dès que plusieurs personnes vendent et que le stock compte, les erreurs de saisie et les versions multiples coûtent cher.

## Votre commerce doit vendre même quand le réseau tombe ?

Voir la [page services](../../services/) ou [contactez-moi](../../contact/).

## Sources

Consultées le 15 décembre 2026.

- MDN Web Docs (Mozilla), [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API).
- MDN Web Docs, [IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API).
- MDN Web Docs, [Storage quotas and eviction criteria](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria).
- MDN Web Docs, [Background Synchronization API](https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API).
- IETF, [The Idempotency-Key HTTP Header Field](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/) (brouillon, non finalisé).
- EDICOM, [Facture normalisée au Bénin](https://edicomgroup.com/blog/electronic-invoicing-benin-facture-normalisee) : source privée, à confirmer auprès de la [DGI](https://www.impots.bj/).
