# Ajouter de l'IA à une application Django

**Auteur :** Wesley Domingo
**Licence :** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr). Vous pouvez partager et adapter ce texte, y compris à des fins commerciales, en créditant l'auteur et en indiquant les modifications. Extraits de code : MIT.
**Version :** 1.0 (brouillon, décembre 2026)

Un guide court et pratique pour ajouter une fonction à base de grand modèle de langage (LLM) à un projet Django existant sans le désorganiser. Il est écrit à partir de la documentation officielle de Django, de Celery et de l'API d'Anthropic, sans la recopier. Les exemples utilisent le SDK Python d'Anthropic ; la structure vaut pour n'importe quel fournisseur.

## 1. Voir le modèle comme un service distant peu fiable

Un appel à un LLM est lent (des secondes), coûte de l'argent à chaque usage, peut échouer, peut être limité en débit, et peut renvoyer une sortie fausse ou inattendue. Concevez pour cela dès le départ ; le reste du guide en découle.

Avant d'écrire du code, répondez à quatre questions :

1. Quelle tâche exacte le modèle fera-t-il (résumer, classer, extraire, répondre) ?
2. Que se passe-t-il quand il se trompe ? L'utilisateur peut-il le voir et corriger ?
3. Quelles données quittent votre système, et avez-vous le droit de les envoyer ?
4. Quel est le coût mensuel maximal acceptable par utilisateur ?

## 2. Mettre le fournisseur derrière un seul module

Créez un module, par exemple `ai/services.py`. C'est le seul endroit qui importe le SDK et construit les prompts. Les vues, formulaires et tâches appellent de simples fonctions comme `summarise_ticket(text) -> Summary`.

```python
# ai/services.py
import anthropic
from django.conf import settings

_client = anthropic.Anthropic(timeout=30.0, max_retries=2)  # clé lue dans ANTHROPIC_API_KEY

def summarise(text: str) -> str:
    response = _client.messages.create(
        model=settings.AI_MODEL,      # configuration, pas du code
        max_tokens=400,
        system="Tu résumes des tickets de support en trois phrases.",
        messages=[{"role": "user", "content": text[:8000]}],
    )
    return response.content[0].text
```

Avantages : un seul endroit pour changer de modèle, ajouter des journaux, plafonner l'entrée, compter les jetons, et remplacer le client par un faux dans les tests.

## 3. Configuration et secrets

- La clé d'API vit dans l'environnement, jamais dans le dépôt. Le SDK lit `ANTHROPIC_API_KEY` par défaut.
- Le nom du modèle est un réglage. Consultez la liste actuelle des modèles du fournisseur avant de choisir, et attendez-vous à le changer.
- Définissez un délai d'expiration de requête et un petit nombre fixe de nouvelles tentatives.

## 4. Ne pas bloquer la requête web

Un appel qui peut durer plusieurs secondes ne doit pas immobiliser un worker web. Options :

- **Tâche d'arrière-plan** (par exemple Celery) : la vue crée un enregistrement au statut `pending`, met une tâche en file, et la page vérifie le statut ou est notifiée quand il passe à `done`.
- **Streaming** : quand l'utilisateur regarde la réponse s'afficher, envoyez les jetons au navigateur au fil de l'eau. Prévoyez ASGI ou une configuration de workers qui accepte les réponses longues.

Stockez le résultat avec la référence de l'entrée, le nom du modèle, le nombre de jetons et un horodatage. Cela permet le débogage, le suivi des coûts et la relance.

## 5. Gérer l'échec volontairement

Interceptez les erreurs du SDK pour les problèmes de connexion, les limites de débit et les erreurs de statut de l'API. Montrez à l'utilisateur un message clair et un moyen de continuer sans IA. Journalisez l'identifiant de requête et la classe d'erreur, pas le prompt complet. Ne réessayez pas indéfiniment : une limite de tentatives empêche une panne de multiplier votre facture.

## 6. Maîtriser coûts et abus

- Enregistrez les nombres de jetons d'entrée et de sortie pour chaque appel.
- Appliquez un quota ou une limite de débit par utilisateur, dans la vue ou avec la limitation de Django REST framework.
- Plafonnez la taille de l'entrée acceptée.
- Envisagez le cache de prompt quand un long préfixe se répète.
- Ajoutez une alerte sur la dépense quotidienne.

## 7. Traiter la sortie comme une entrée non fiable

Le texte du modèle est une donnée venue de l'extérieur de votre système.

- Échappez-le dans les gabarits. Ne le marquez jamais `|safe`.
- Ne le passez jamais à `eval`, à un shell ou à du SQL brut.
- Pour une sortie structurée, analysez-la et validez-la avec un sérialiseur ou un schéma ; rejetez ce qui ne correspond pas.
- Si le modèle peut appeler des outils, donnez à chacun le minimum de droits, et demandez à l'utilisateur de confirmer toute action à effet de bord.

## 8. Injection de prompt

Le texte fourni par l'utilisateur, ou celui d'une page web ou d'un document que vous donnez au modèle, peut contenir des instructions. Gardez vos propres consignes dans le prompt système, présentez le contenu extérieur comme une donnée clairement délimitée, ne mettez jamais de secret dans le prompt, et ne laissez jamais la sortie du modèle trancher des questions de sécurité comme qui peut voir quoi. Le filtrage aide ; ce sont les permissions de votre propre code qui vous protègent.

## 9. Vie privée

N'envoyez que les champs dont la tâche a besoin. Retirez ou évitez les données personnelles quand c'est possible. Décidez combien de temps prompts et réponses sont conservés, et dites-le à vos utilisateurs dans votre page de confidentialité. Vérifiez les conditions de traitement des données du fournisseur pour votre usage.

## 10. Tester sans réseau

Injectez un faux client qui renvoie des réponses prédéfinies, et testez : une réponse normale, une réponse vide, une sortie structurée mal formée, un délai dépassé, une limite de débit. La suite de tests ne doit jamais appeler la vraie API.

```python
def test_summary_failure_shows_fallback(monkeypatch, client):
    monkeypatch.setattr("ai.services.summarise", lambda text: (_ for _ in ()).throw(TimeoutError()))
    response = client.post("/tickets/1/summarise/")
    assert "indisponible" in response.content.decode()
```

## 11. Checklist de lancement

- [ ] Un seul module de service ; aucun import du SDK ailleurs
- [ ] Clé d'API dans l'environnement ; nom du modèle dans les réglages
- [ ] Délai, nouvelles tentatives bornées, `max_tokens` définis
- [ ] Appels lents en tâches d'arrière-plan ou en streaming
- [ ] Erreurs gérées avec un repli visible
- [ ] Consommation de jetons enregistrée ; quota et alerte de dépense en place
- [ ] Sortie échappée et validée ; outils au moindre privilège
- [ ] Données personnelles minimisées ; conservation décidée et documentée
- [ ] Les tests utilisent un faux client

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
- Django, Security in Django : https://docs.djangoproject.com/en/stable/topics/security/
- Django REST framework, Throttling : https://www.django-rest-framework.org/api-guide/throttling/
- OWASP, Top 10 for LLM applications : https://owasp.org/www-project-top-10-for-large-language-model-applications/

## Licence

« Ajouter de l'IA à une application Django » par Wesley Domingo est publié sous licence CC BY 4.0 : https://creativecommons.org/licenses/by/4.0/deed.fr
