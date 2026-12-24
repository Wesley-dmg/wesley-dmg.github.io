---
title: "API Claude avec Python : clé, prix et premier appel"
description: "Obtenir une clé API Claude, faire un premier appel en Python, estimer le coût mensuel et gérer erreurs et réponses tronquées que les tutoriels ignorent."
date: 2026-12-15
updated: 2026-12-19
tags: ["api-claude", "python", "anthropic", "llm", "prix-api"]
language: fr
translationKey: claude-api-python
category: ia-automatisation
image: ../../../assets/images/blog/claude-api-python/cover.webp
imageAlt: "Illustration plate : un ordinateur de bureau relié par un câble à un nuage qui contient un cadenas et une clé"
draft: false
---

**Pour utiliser l'API Claude depuis Python : créez une clé sur [platform.claude.com](https://platform.claude.com), achetez des crédits (minimum 5 $, il n'y a pas d'offre gratuite), lancez `pip install anthropic`, puis appelez `client.messages.create()`.** Avec Claude Sonnet 5.5, une requête de 1 000 jetons en entrée et 500 en sortie coûte 0,007 $.

*Tarifs et noms de modèles vérifiés le 19 décembre 2026. Revérifiez la [page officielle des tarifs](https://platform.claude.com/docs/en/about-claude/pricing) avant de vous y fier. Les prix sont en dollars américains.*

## Combien coûte l'API Claude ?

Vous payez au jeton, entrée et sortie séparément. Un jeton est un fragment de mot.

| Modèle | Identifiant API | Entrée / 1 M jetons | Sortie / 1 M jetons | Coût de 1 000 en entrée + 500 en sortie |
|---|---|---|---|---|
| Haiku 5.5 (prompts jusqu'à 100 K) | `claude-haiku-5-5` | 0,10 $ | 0,50 $ | 0,00035 $ |
| Sonnet 5.5 | `claude-sonnet-5-5` | 2 $ | 10 $ | 0,007 $ |
| Opus 5.5 | `claude-opus-5-5` | 4 $ | 20 $ | 0,014 $ |
| Fable 5.2 | `claude-fable-5-2` | 8 $ | 40 $ | 0,028 $ |

Haiku 5.5 passe à 0,50 $ et 2,50 $ par million dès qu'un prompt dépasse 100 K jetons. Source : [tarifs officiels](https://platform.claude.com/docs/en/about-claude/pricing).

Deux façons de payer moins :

- **API Batch :** 50 % de réduction pour les travaux qui peuvent attendre. La plupart des lots se terminent en moins d'une heure, avec une limite de 24 heures ([documentation du batch](https://platform.claude.com/docs/en/build-with-claude/batch-processing)).
- **Cache de prompt :** quand beaucoup de requêtes partagent un long début, le relire depuis le cache coûte une petite fraction du prix d'entrée. L'écrire dans le cache coûte plus cher qu'une entrée normale : cela ne rapporte qu'en cas de réutilisation.

**Commencez par le modèle le moins cher qui réussit vos tests**, pas par le plus gros.

<figure class="figure-wide">

![Graphique en barres comparant le coût d'une requête de 1 000 jetons en entrée et 500 en sortie sur Haiku 5.5, Sonnet 5.5, Opus 5.5 et Fable 5.2, de 0,00035 $ à 0,028 $](../../../assets/images/blog/claude-api-python/price-chart-fr.svg)

<figcaption>La même requête sur quatre modèles : l'écart est presque de 1 à 80.</figcaption>

</figure>

## Comment obtenir une clé d'API ?

1. Créez un compte sur [platform.claude.com](https://platform.claude.com). L'API est facturée séparément d'un abonnement au chat Claude.
2. Ajoutez des crédits sur la page de facturation (Billing).
3. Créez une clé et rangez-la dans une variable d'environnement nommée `ANTHROPIC_API_KEY`. Ne la mettez jamais dans Git.

```powershell
$env:ANTHROPIC_API_KEY = "votre-cle"
```

```bash
export ANTHROPIC_API_KEY="votre-cle"
```

Anthropic publie une [liste des pays pris en charge](https://www.anthropic.com/supported-countries) ; le Bénin y figure.

Le paiement se fait en dollars : vérifiez auprès de votre banque ou de votre service de paiement que votre carte accepte les paiements en ligne en devise étrangère avant d'acheter des crédits.

<figure class="figure-wide">

![Photo d'un ordinateur portable ouvert sur un éditeur de code, posé sur un bureau en bois à côté d'un carnet à spirale et d'un stylo bleu](../../../assets/images/blog/claude-api-python/01-poste-de-travail.webp)

<figcaption>Un poste de travail ordinaire suffit : l'ordinateur, un éditeur, et la clé rangée dans une variable d'environnement. <em>Photo : Lukas Blazek, Pexels.</em></figcaption>

</figure>

## Comment faire son premier appel ?

Python 3.10 ou plus récent est nécessaire.

```bash
pip install anthropic
```

```python
import anthropic

client = anthropic.Anthropic()  # lit ANTHROPIC_API_KEY

message = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=1000,
    system="Tu réponds en deux phrases.",
    messages=[{"role": "user", "content": "Qu'est-ce qu'une API ?"}],
)

for block in message.content:
    if block.type == "text":
        print(block.text)

print(message.stop_reason, message.usage.input_tokens, message.usage.output_tokens)
```

## Comment lire correctement la réponse ?

- **`content` est une liste de blocs.** Ne supposez pas que `content[0]` est du texte : parcourez la liste et vérifiez `block.type`.
- **`stop_reason`** doit valoir `end_turn` ici. `max_tokens` signifie que la réponse a été coupée. `refusal` signifie que le modèle a refusé.
- **`usage`** correspond à ce qui est facturé. Enregistrez-le dès le premier jour.

L'API ne garde aucune mémoire de conversation à votre place : pour continuer un échange, renvoyez les messages précédents. Une longue conversation coûte donc de plus en plus cher à chaque tour.

## À quoi ressemble un vrai mois de facture ?

Multipliez avant de construire. Hypothèse d'exemple : 3 000 requêtes par mois, 1 500 jetons en entrée et 400 en sortie chacune, sur Sonnet 5.5.

| Poste | Calcul | Coût |
|---|---|---|
| Entrée | 4,5 M jetons × 2 $ | 9 $ |
| Sortie | 1,2 M jetons × 10 $ | 12 $ |
| **Total** | avant cache ou batch | **21 $ par mois** |

<figure class="figure-wide">

![Calcul d’un mois sur Sonnet 5.5 : 3 000 requêtes de 1 500 jetons en entrée et 400 en sortie donnent 4,5 millions de jetons en entrée à 2 $ le million, soit 9 $, et 1,2 million de jetons en sortie à 10 $ le million, soit 12 $, pour 21 $ par mois avant mise en cache ou traitement par lots](../../../assets/images/blog/claude-api-python/02-monthly-bill-fr.svg)

<figcaption>La facture mensuelle, pas à pas : le volume multiplié par le prix du million de jetons.</figcaption>

</figure>

```python
def cost_usd(usage, price_in=2.0, price_out=10.0):
    """Prix de Sonnet 5.5 par million de jetons ; les jetons en cache sont facturés autrement."""
    return (usage.input_tokens * price_in + usage.output_tokens * price_out) / 1_000_000
```

## Comment afficher la réponse au fur et à mesure ?

```python
with client.messages.stream(
    model="claude-sonnet-5-5",
    max_tokens=1000,
    messages=[{"role": "user", "content": "Explique HTTP à un commerçant."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
    final = stream.get_final_message()
```

## Comment obtenir du JSON fiable ?

Ne demandez pas « du JSON uniquement » en espérant que ça marche. Utilisez les [sorties structurées](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) avec un modèle Pydantic :

```python
from pydantic import BaseModel

class Lead(BaseModel):
    name: str
    email: str
    wants_quote: bool

result = client.messages.parse(
    model="claude-haiku-5-5",
    max_tokens=500,
    messages=[{"role": "user", "content": "Bonjour, je suis Ada (ada@example.com), pouvez-vous chiffrer une application de stock ?"}],
    output_format=Lead,
)
print(result.parsed_output)
```

La structure est garantie par le schéma quand la réponse se termine normalement. Les *valeurs*, elles, peuvent encore être fausses : validez ce qui compte.

## Quelles erreurs faut-il prévoir ?

| Code | Signification | Que faire |
|---|---|---|
| 401 | Clé erronée ou absente | Vérifier la variable d'environnement |
| 402 | Problème de facturation | Vérifier les crédits et le paiement |
| 429 | Limite de débit ou plafond de dépense | Attendre ; un 429 de plafond n'a pas de `retry-after` et échoue en boucle |
| 529 | API surchargée | Réessayer plus tard |

Le SDK réessaie déjà deux fois les erreurs de connexion, les délais dépassés, les 408, 409, 429 et 5xx ([SDK Python](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/python)). N'ajoutez pas votre propre boucle de reprise par-dessus sans y réfléchir.

```python
client = anthropic.Anthropic(timeout=60.0, max_retries=3)

try:
    message = client.messages.create(
        model="claude-sonnet-5-5",
        max_tokens=1000,
        messages=[{"role": "user", "content": "Bonjour"}],
    )
except anthropic.RateLimitError:
    print("Limite atteinte : mettez la tâche en file et réessayez plus tard.")
except anthropic.APIConnectionError:
    print("Problème réseau : gardez les données d'entrée, ne les perdez pas.")
except anthropic.APIStatusError as error:
    print("Erreur API", error.status_code, error.message)
```

Le délai par défaut est de 10 minutes, bien trop long pour une requête web. Pour les traitements lents, utilisez une [file de tâches de fond](../django-celery-ai-background-jobs/). C'est aussi utile avec une connexion instable : la tâche peut reprendre sans que l'utilisateur attende.

<figure class="figure-wide">

![Deux colonnes : ce que le SDK réessaie déjà deux fois (erreurs de connexion, délais dépassés, erreurs 408, 409, 429 et 5xx) et ce qu’il vous reste à décider (le délai, max_retries, l’ajout ou non de votre propre boucle de reprise)](../../../assets/images/blog/claude-api-python/03-sdk-retries-fr.svg)

<figcaption>N’empilez pas votre propre boucle de reprise sur celle du SDK sans y réfléchir.</figcaption>

</figure>

<figure>

![Arbre de décision pour une erreur d'API : 401 et 402 s'arrêtent et demandent une personne, 429 et 529 sont réessayés avec un délai, une erreur de connexion garde les données et réessaie](../../../assets/images/blog/claude-api-python/error-handling-fr.svg)

<figcaption>Réessayez ce qui est temporaire. Arrêtez et alertez pour ce qui échouera toujours de la même façon.</figcaption>

</figure>

## Que vérifier avant la mise en production ?

- Les clés uniquement côté serveur, jamais dans du code de navigateur ou d'application mobile.
- Une limite de dépense et une alerte.
- Une limite de requêtes par utilisateur dans votre application.
- N'envoyer que les données utiles à la tâche, et lire les [règles de conservation des données](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention).
- Un petit jeu de cas de test réels à relancer à chaque changement de modèle ou de prompt.

<figure class="figure-wide">

![Schéma : le navigateur ou l'application mobile envoie une requête sans clé à votre serveur ; le serveur, qui garde la clé dans la variable ANTHROPIC_API_KEY, appelle l'API Claude avec la clé](../../../assets/images/blog/claude-api-python/05-cle-cote-serveur-fr.svg)

<figcaption>Le navigateur et l'application mobile parlent à votre serveur ; seul le serveur parle à l'API Claude avec la clé.</figcaption>

</figure>

<figure class="figure-wide">

![Liste de contrôle de cinq points avant la mise en ligne : clés uniquement côté serveur, limite de dépense et alerte, limite de requêtes par utilisateur, seulement les données utiles à la tâche, un petit jeu de cas de test réels](../../../assets/images/blog/claude-api-python/04-before-shipping-fr.svg)

<figcaption>Cinq vérifications avant la mise en ligne.</figcaption>

</figure>

Pour voir ces éléments dans un vrai projet, lisez [comment ajouter l'IA à une application Django existante](../add-ai-to-existing-django-app/).

## Comment ce code a-t-il été vérifié ?

Les extraits ont été vérifiés pour la syntaxe Python seulement. **Ils n'ont pas été exécutés avec une vraie clé**, et aucune sortie ni aucun nombre de jetons de cet article ne vient d'un appel réel. Les tarifs, noms de modèles et comportements d'erreur viennent de la documentation officielle citée en sources, lue le 15 décembre 2026.

## FAQ

### L'API Claude est-elle gratuite ?
Non. Les comptes en libre-service n'ont ni offre gratuite ni crédits offerts ; l'achat minimum est de 5 $.

### Un abonnement Claude Pro suffit-il pour utiliser l'API ?
Non. L'usage de l'API est facturé séparément, au jeton.

### Par quel modèle commencer ?
Haiku 5.5 pour classer et extraire, Sonnet 5.5 pour les tâches générales. Testez sur vos propres exemples avant de monter en gamme.

### L'API d'Anthropic est-elle compatible avec Django ou FastAPI ?
Oui. C'est une bibliothèque Python normale : appelez-la depuis une fonction de service ou une tâche de fond.

## Vous voulez l'intégrer à votre produit ?

Je propose d'ajouter des fonctions Claude à des applications Python et Django existantes. [Contactez-moi](../../contact/) en décrivant ce que le modèle doit faire et un volume mensuel approximatif, et je vous aide à le chiffrer.

## Sources

- Anthropic, [Get started](https://platform.claude.com/docs/en/get-started) (en anglais), consulté le 15 décembre 2026.
- Anthropic, [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview) (en anglais), consulté le 15 décembre 2026.
- Anthropic, [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) (en anglais), consultée le 19 décembre 2026.
- Anthropic, [Errors](https://platform.claude.com/docs/en/api/errors) et [Rate limits](https://platform.claude.com/docs/en/api/rate-limits) (en anglais), consulté le 15 décembre 2026.
- Anthropic, [Python SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/python) (en anglais), consulté le 15 décembre 2026.
- Anthropic, [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) (en anglais), consulté le 15 décembre 2026.
