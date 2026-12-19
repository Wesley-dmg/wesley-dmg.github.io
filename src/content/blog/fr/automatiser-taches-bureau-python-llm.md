---
title: "Automatiser les tâches de bureau avec Python et un LLM : 5 cas"
description: "Factures, tri des messages, comptes rendus, relances, rapport hebdomadaire : ce qu'on peut automatiser, qui fait quoi (Python, LLM, humain), avec un exemple de code."
date: 2026-12-19
updated: 2026-12-19
tags: ["automatisation", "python", "llm", "claude-api", "pme"]
language: fr
translationKey: office-tasks-python-llm
image: ../../../assets/images/blog/office-tasks-python-llm/cover.png
imageAlt: "Schéma : un document est lu par le modèle, vérifié par Python, puis validé par une personne"
draft: true
---

**Les bonnes candidates sont les tâches fréquentes, répétitives et faciles à vérifier : saisir des factures, trier des messages, rédiger des comptes rendus, préparer des relances et produire le rapport de la semaine.** La règle qui évite la plupart des déconvenues : Python fait les calculs et les envois, le modèle de langage (LLM) ne fait que lire et rédiger, et une personne valide ce qui engage l'entreprise.

<!-- REMPLACER : remplacer ce schéma par une capture d'une vraie automatisation (données fictives). -->
<figure class="figure-wide">

![Schéma du partage des rôles : le modèle de langage lit le document, Python vérifie les totaux et écrit le fichier, une personne valide ce qui engage l'entreprise.](../../../assets/images/blog/office-tasks-python-llm/diagram.png)

<figcaption>Le partage des rôles qui évite la plupart des déconvenues : le modèle lit, Python vérifie, l'humain valide.</figcaption>

</figure>

## Comment savoir si une tâche vaut la peine ?

Faites ce calcul avant tout développement :

> temps par fois × nombre de fois par mois = heures en jeu

Retirez le temps de vérification. Une tâche de 3 minutes faite 300 fois par mois représente 15 heures ; si la relecture prend 1 minute, vous en récupérez 10. Comparez ensuite au coût de développement et de maintenance.

## 1. Saisir les factures et les reçus

- **Avant :** recopier fournisseur, date et montants dans un tableur.
- **Le LLM** lit le PDF ou la photo et renvoie des champs structurés.
- **Python** vérifie (HT + taxes = TTC), détecte les doublons, écrit le fichier.
- **L'humain** contrôle les lignes signalées.

Exemple avec l'API Claude :

```python
# pip install anthropic pydantic
import base64
from pathlib import Path

import anthropic
from pydantic import BaseModel


class Facture(BaseModel):
    fournisseur: str
    numero: str
    date: str
    total_ht: float
    taxes: float
    total_ttc: float
    devise: str


client = anthropic.Anthropic()  # lit la variable ANTHROPIC_API_KEY
pdf = base64.standard_b64encode(Path("facture.pdf").read_bytes()).decode()

reponse = client.messages.parse(
    model="claude-haiku-5-5",
    max_tokens=1000,
    messages=[{
        "role": "user",
        "content": [
            {"type": "document",
             "source": {"type": "base64", "media_type": "application/pdf", "data": pdf}},
            {"type": "text", "text": "Extrais les champs de cette facture. Date au format AAAA-MM-JJ."},
        ],
    }],
    output_format=Facture,
)

f = reponse.parsed_output
if f is None:
    print("Lecture impossible : saisie manuelle")
elif abs(f.total_ht + f.taxes - f.total_ttc) > 1:
    print("À vérifier : les totaux ne concordent pas", f)
else:
    print(f)
```

Le contrôle des totaux ne prouve pas que la lecture est juste, mais il attrape une partie des erreurs. La syntaxe du code a été vérifiée ; il n'a pas encore été exécuté avec l'API réelle.

**Ordre de grandeur du coût de l'IA** (hypothèse : 3 000 tokens en entrée et 300 en sortie par facture, 500 factures par mois, [tarif Claude Haiku 5.5](https://platform.claude.com/docs/en/about-claude/pricing) de 0,10 $ et 0,50 $ par million de tokens) : environ **0,23 $ par mois**. Le coût réel est dans le développement et la relecture, pas dans les appels. Mesurez vos tokens : un document de plusieurs pages en consomme davantage.

## 2. Trier les messages et préparer les réponses

Le modèle classe chaque demande (devis, réclamation, information) et prépare un brouillon à partir de vos réponses types. Il n'envoie rien : la personne relit et envoie. Commencez par le classement seul, et n'ajoutez les brouillons que s'il est juste.

Pour WhatsApp, voir [l'article sur l'assistant IA WhatsApp avec validation humaine](../assistant-ia-whatsapp-pme/).

## 3. Transformer des notes en compte rendu

À partir de notes ou d'une transcription, le modèle produit : décisions, actions, responsables, échéances. Demandez-lui d'écrire « non précisé » au lieu de deviner un responsable ou une date. Prévenez les participants si la réunion est enregistrée.

## 4. Préparer les relances d'impayés

Ici, l'IA est presque facultative. Python lit le tableau des factures, repère les retards et remplit un modèle de message. Le LLM peut ajuster le ton selon l'ancienneté du retard. **Ne le laissez jamais calculer ni recopier un montant :** injectez les chiffres par le code, et validez avant envoi. Dans une école, la même mécanique sert aux rappels de scolarité, avec une attention particulière au ton et à la confidentialité.

## 5. Produire le rapport hebdomadaire

Python calcule les chiffres à partir de l'export de votre caisse ou de votre logiciel : ventes, meilleurs produits, ruptures. Le modèle rédige trois phrases de commentaire à partir de ces seuls chiffres. Si le commentaire est faux, le tableau reste juste.

## Python seul ou Python + LLM ?

| Besoin | Outil |
|---|---|
| Les données sont déjà rangées en colonnes | Python seul |
| Il faut appliquer une règle fixe | Python seul |
| Il faut lire un texte libre ou un document varié | LLM, puis contrôles en Python |
| Il faut décider d'un paiement, d'une sanction, d'une embauche | Un humain |

Voir aussi : [agent IA, chatbot ou automatisation ?](../agent-ia-chatbot-automatisation/) Pour appeler l'API Claude pas à pas : [API Claude avec Python](../claude-api-python/).

## Que faire des données personnelles ?

Envoyer un document à une API, c'est le transmettre à un prestataire. Avant de commencer : envoyez seulement ce qui est nécessaire, lisez les conditions de conservation du fournisseur, informez les personnes concernées, et vérifiez vos obligations (APDP au Bénin, RGPD pour une entreprise ou des clients en Europe). Évitez les données de santé ou d'élèves dans un premier projet.

## Par laquelle commencer ?

Choisissez **une** tâche. Gardez l'ancienne méthode en parallèle pendant deux semaines, notez les erreurs, puis décidez.

[À COMPLÉTER PAR WESLEY : une automatisation réellement faite (tâche, temps avant et après, erreur rencontrée), capture, et résultat du script sur une facture fictive.]

## FAQ

### Faut-il savoir programmer ?
Pour les cas simples, des outils sans code existent. Un script sur mesure devient utile quand il faut des contrôles précis, vos propres fichiers ou votre logiciel.

### L'IA peut-elle se tromper sur un montant ?
Oui. C'est pourquoi les contrôles en code et la validation humaine font partie de la solution.

### Et avec une connexion instable ?
L'appel à l'API exige internet. Prévoyez une file d'attente : les documents sont enregistrés localement et traités au retour du réseau.

### Est-ce que cela remplace un employé ?
L'objectif réaliste est de supprimer la recopie, pas le jugement.

## Une tâche vous prend trop de temps ?

Décrivez-la en quelques lignes, avec un exemple sans données sensibles, via la page [contact](../../contact/) : je vous dirai si elle vaut la peine d'être automatisée, y compris quand la réponse est « pas encore ».

## Sources

*Toutes les pages ci-dessous ont été consulté le 19 décembre 2026. Le calcul de coût utilise le tarif affiché à cette date ; il change souvent.*

- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), documentation Claude, Anthropic.
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs), documentation Claude, Anthropic.
- [PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support), documentation Claude, Anthropic.
