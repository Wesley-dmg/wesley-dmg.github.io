---
title: "RAG : une IA qui répond à partir des données de votre entreprise"
description: "Le RAG expliqué simplement : quand il est utile, comment il fonctionne, ce qui le fait échouer, et un exemple de départ avec Django, PostgreSQL et pgvector."
date: 2026-12-15
updated: 2026-12-19
tags: ["rag", "ia-entreprise", "django", "pgvector", "embeddings"]
language: fr
translationKey: rag-donnees-entreprise
image: ../../../assets/images/blog/rag-donnees-entreprise/cover.webp
imageAlt: "Illustration abstraite : un réseau de points reliés dont un seul, plus grand et ambré, représente le passage retrouvé"
draft: true
---

<!-- REMPLACER : image de couverture (cover.webp, illustration originale générée) par une image de Wesley, par exemple la page de test de ragkit avec une réponse sourcée sur des documents factices. Mettre à jour imageAlt. -->

**Pour qu'une IA réponde à partir de vos documents, on n'a généralement pas besoin d'entraîner un modèle : on utilise le RAG** (*retrieval-augmented generation*, génération augmentée par recherche). Au moment de la question, le système cherche les passages utiles dans vos documents, les donne au modèle, et lui demande de répondre uniquement à partir d'eux, en citant ses sources.

## Comment fonctionne un RAG ?

<figure class="figure-wide">

![Schéma en deux lignes d'un système RAG : les documents sont découpés, transformés en embeddings et enregistrés une fois ; à chaque question, une recherche filtrée selon les droits trouve des passages, et le modèle répond à partir d'eux avec ses sources ou dit qu'il n'a rien trouvé](../../../assets/images/blog/rag-donnees-entreprise/pipeline-fr.svg)

<figcaption>Ligne du haut : la préparation, une fois. Ligne du bas : ce qui se passe à chaque question.</figcaption>

</figure>

<!-- REMPLACER : schéma original généré (pipeline-fr.svg), à remplacer si Wesley veut montrer l'architecture réelle de ragkit. -->

**Une fois, puis à chaque mise à jour :**

1. on rassemble les documents (procédures, catalogue, contrats types, FAQ) ;
2. on les découpe en passages ;
3. on calcule pour chaque passage un *embedding*, une suite de nombres qui représente son sens ;
4. on enregistre le tout dans une base.

**À chaque question :**

1. on cherche les passages les plus proches de la question ;
2. on les envoie au modèle avec la question ;
3. le modèle répond et indique ses sources, ou dit qu'il ne sait pas.

## Avez-vous vraiment besoin d'un RAG ?

| Situation | Solution plus simple |
|---|---|
| Quelques pages de documents, stables | Les donner entièrement au modèle |
| Réponses dans une base structurée (stock, factures) | Une requête, appelée par le modèle comme un outil |
| Vingt questions qui reviennent | Une FAQ |
| Beaucoup de documents, qui changent, questions variées | **RAG** |

Un RAG ne sait pas additionner vos ventes du mois en lisant des PDF. Pour des chiffres, interrogez la base.

## Qu'est-ce qui fait échouer un RAG ?

- **Des documents sales** : trois versions du même tarif, des scans illisibles. Le modèle citera la mauvaise avec assurance.
- **Un découpage maladroit** : un tableau coupé en deux, une condition séparée de son exception.
- **Une recherche trop faible** : les références produit et les noms propres sont souvent mieux trouvés par mots-clés que par le sens. D'où l'intérêt de combiner les deux.
- **L'absence de droits** : si la recherche ignore les permissions, un employé obtient un passage du dossier RH. Le filtrage doit se faire **dans la requête**, avant le modèle.
- **L'absence de refus** : sans passage pertinent, le système doit répondre « je ne trouve pas ».
- **L'absence de mesure** : « ça a l'air bien » n'est pas un test.

## Comment vérifier qu'il répond juste ?

Avant de coder, écrivez 30 à 50 vraies questions avec la réponse attendue et le document où elle se trouve. Ajoutez des questions **sans réponse** dans vos documents. À chaque changement, mesurez séparément :

1. le bon passage est-il retrouvé ?
2. la réponse est-elle fidèle au passage ?
3. le système refuse-t-il quand il faut ?

Si le passage n'est pas retrouvé, changer de modèle de rédaction ne servira à rien.

## Un point de départ avec Django et PostgreSQL

Si votre application utilise déjà PostgreSQL, l'extension [pgvector](https://github.com/pgvector/pgvector) évite d'ajouter une base spécialisée au départ.

```bash
pip install pgvector anthropic
```

```python
# migration : activer l'extension
from django.db import migrations
from pgvector.django import VectorExtension

class Migration(migrations.Migration):
    operations = [VectorExtension()]
```

```python
# models.py
from django.db import models
from pgvector.django import VectorField

class Passage(models.Model):
    source = models.CharField(max_length=200)
    texte = models.TextField()
    equipe = models.ForeignKey("auth.Group", on_delete=models.CASCADE)
    embedding = VectorField(dimensions=1024)
```

```python
# recherche.py : les droits sont filtrés AVANT le classement
from pgvector.django import CosineDistance

def passages_pour(user, vecteur_question, k=5, distance_max=0.6):
    return (
        Passage.objects
        .filter(equipe__in=user.groups.all())
        .annotate(distance=CosineDistance("embedding", vecteur_question))
        .filter(distance__lt=distance_max)
        .order_by("distance")[:k]
    )
```

La valeur `0.6` est un point de départ à régler avec vos questions de test, pas une constante. Si la fonction ne renvoie rien, n'appelez pas le modèle : répondez que l'information n'a pas été trouvée.

Pour les embeddings, Anthropic ne propose pas de modèle : sa documentation recommande Voyage AI et invite à comparer d'autres fournisseurs ; des modèles hébergés chez vous existent aussi. Le même modèle doit servir à l'indexation et aux questions ; si vous en changez, il faut tout recalculer. Les `1024` dimensions du code dépendent du modèle choisi : alignez-les.

Pour la recherche par mots-clés, PostgreSQL fournit la [recherche plein texte](https://www.postgresql.org/docs/current/textsearch-controls.html), avec une configuration `french`.

Pour brancher cela sur une application existante, voir [ajouter de l'IA à une application Django](../add-ai-to-existing-django-app/).

### Comment ce code a-t-il été vérifié ?
La syntaxe Python a été contrôlée. **Il n'a jamais été exécuté** : ni PostgreSQL, ni embeddings réels.

[À COMPLÉTER PAR WESLEY : exécuter cet exemple (ou le remplacer par un extrait de ragkit déjà testé) et décrire ce qui a été lancé.]

## Où partent vos données ?

Avec une API, la question et les passages sont envoyés au fournisseur du modèle (et les documents au fournisseur d'embeddings). Vérifiez pour chacun : entraînement, durée de conservation, lieu de traitement. À la date de rédaction, Anthropic indique ne pas entraîner ses modèles sur les données des produits commerciaux sauf accord, et OpenAI de même pour son API, avec des journaux de contrôle des abus conservés jusqu'à 30 jours par défaut. Relisez les textes à jour. S'il y a des données personnelles, les règles de protection des données s'appliquent.

## Ce que je construis : ragkit

**ragkit** est ma boîte à outils RAG en Python, **en cours de développement**. Ce n'est pas un produit fini : son dépôt est privé.

| Testé en conditions réelles | Pas encore testé en réel |
|---|---|
| Stockage en mémoire, Chroma, Qdrant, PostgreSQL avec pgvector (Neon) | OpenAI, Claude, Gemini et les autres fournisseurs en ligne hors Groq |
| Modèles via Groq et Ollama | |
| Documents PDF, page de test | |

Il est conçu pour ne pas répondre quand aucun passage n'est pertinent et pour citer ses sources. Le code Django ci-dessus est un exemple d'article, distinct de ragkit. (Ces informations viennent de mes notes sur le projet, créé le 14 décembre 2026.)

[À COMPLÉTER PAR WESLEY :
- confirmer que vous voulez nommer ragkit, et le tableau ci-dessus à la date de publication ;
- un test mesuré (corpus, nombre de questions, résultat) et une difficulté rencontrée ;
- un lien seulement si le dépôt devient public, après vérification qu'aucune clé n'est dans l'historique ;
- Wassa (MVP) utilise-t-il une recherche RAG ? Sinon, ne pas l'associer à cet article.]

## FAQ

### C'est quoi un RAG, en une phrase ?
Une IA qui va chercher des passages dans vos documents avant de répondre.

### Le RAG supprime-t-il les erreurs ?
Non. Il les réduit et les rend vérifiables grâce aux sources, à condition qu'on les affiche.

### RAG ou fine-tuning ?
Pour des connaissances qui changent, le RAG. Le fine-tuning sert plutôt à imposer un style ou un format.

### Peut-il lire des PDF scannés ?
Après reconnaissance de caractères, avec une qualité qui dépend du scan. Testez sur vos pires documents.

### Combien ça coûte ?
Voir [combien coûte un assistant IA ou un logiciel sur mesure](../prix-assistant-ia-logiciel-sur-mesure/).

## Envie de tester sur vos documents ?

Envoyez-moi dix questions et les documents qui y répondent (sans données sensibles) : c'est le meilleur cahier des charges. Voir la [page services](../../services/) ou [contactez-moi](../../contact/).

## Sources

- pgvector, [dépôt pgvector](https://github.com/pgvector/pgvector) et [pgvector-python](https://github.com/pgvector/pgvector-python), consultés le 15 décembre 2026.
- Anthropic, [Embeddings (documentation Claude)](https://platform.claude.com/docs/en/build-with-claude/embeddings), consultée le 19 décembre 2026.
- PostgreSQL Global Development Group, [Text Search Controls](https://www.postgresql.org/docs/current/textsearch-controls.html), consultée le 15 décembre 2026.
- Anthropic, [Is my data used for model training?](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training), consultée le 15 décembre 2026.
- OpenAI, [Your data (API)](https://developers.openai.com/api/docs/guides/your-data), consultée le 15 décembre 2026.
