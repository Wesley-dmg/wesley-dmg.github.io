# Django en production : une checklist de sécurité

**Auteur :** Wesley Domingo
**Licence :** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr). Vous pouvez partager et adapter ce texte, y compris à des fins commerciales, en créditant l'auteur et en indiquant les modifications. Extraits de code : MIT.
**Version :** 1.0 (brouillon, décembre 2026)

Ce court guide transforme la documentation de Django en une checklist à dérouler avant chaque mise en production. Il est écrit à partir de la documentation officielle, sans la recopier ; chaque chapitre indique les pages à lire pour le détail. C'est un point de départ, pas un audit de sécurité : une checklist sans écart ne prouve pas qu'une application est sûre.

## 1. Commencer par la vérification du framework

Lancez-la avec le module de réglages de **production** :

```
python manage.py check --deploy
```

Lisez chaque avertissement. Corrigez-le ou écrivez pourquoi il ne s'applique pas. Les réglages de développement donnent des résultats trompeurs.

Sources : Django, Deployment checklist ; System check framework.

## 2. Les réglages qui doivent être justes

- `DEBUG = False`. Avec `DEBUG = True`, les pages d'erreur affichent réglages et code.
- `SECRET_KEY` vient de l'environnement et n'est jamais versionnée. Elle signe sessions et jetons.
- `ALLOWED_HOSTS` liste de vrais noms d'hôte, jamais `"*"`.
- Les accès à la base et aux services viennent aussi de l'environnement.

Gardez un seul module de réglages qui lit l'environnement, et faites échouer le démarrage quand une valeur obligatoire manque.

Sources : Django, Settings reference ; The Twelve-Factor App, Config.

## 3. HTTPS et cookies

- Terminez le HTTPS sur le serveur ou le proxy et redirigez le HTTP : `SECURE_SSL_REDIRECT = True`.
- `SESSION_COOKIE_SECURE = True` et `CSRF_COOKIE_SECURE = True` pour que les cookies ne circulent qu'en HTTPS.
- `SECURE_HSTS_SECONDS` : les navigateurs s'en souviennent. Commencez petit (quelques minutes), augmentez par paliers, et n'ajoutez les sous-domaines ou le preload que si chaque sous-domaine sert du HTTPS.
- Derrière un proxy, ne définissez `SECURE_PROXY_SSL_HEADER` que si le proxy écrase cet en-tête à chaque requête. Sinon un client peut prétendre qu'une requête est sécurisée.

Sources : Django, Security in Django ; Settings reference.

## 4. Les attaques où Django aide, et comment garder cette aide

**CSRF.** Gardez `CsrfViewMiddleware`. Mettez `{% csrf_token %}` dans chaque formulaire POST. Considérez chaque `csrf_exempt` comme une décision qui demande une raison écrite, par exemple un webhook qui vérifie une signature.

**XSS.** Les gabarits échappent par défaut. Auditez chaque `|safe`, `mark_safe`, `{% autoescape off %}`. Passez les données au JavaScript avec `json_script`.

**Injection SQL.** L'ORM paramètre les requêtes. Quand il faut écrire du SQL brut, passez les valeurs par `params`, jamais par formatage de chaîne.

**Clickjacking.** Gardez `XFrameOptionsMiddleware`.

**Redirections ouvertes.** Validez un `next` fourni par l'utilisateur avec `url_has_allowed_host_and_scheme`.

Sources : Django, Security in Django ; CSRF ; Clickjacking protection.

## 5. Authentification et permissions

- Chaque vue a besoin d'une règle d'accès explicite : `login_required`, `permission_required`, ou une classe de permission dans Django REST framework.
- Contrôlez les **objets**, pas seulement les vues. Si un utilisateur peut changer `/orders/42/` en `/orders/43/` et voir la commande d'un autre, la vue est cassée. Filtrez les querysets par l'utilisateur courant.
- Configurez `AUTH_PASSWORD_VALIDATORS`. Utilisez le hachage de mots de passe de Django ; ne stockez jamais de mots de passe vous-même.
- Dans Django REST framework, `has_object_permission` n'est appelé que par `get_object()` ; il ne protège ni les listes ni la création.

Sources : Django, Password management ; Django REST framework, Permissions.

## 6. Secrets

- Ne versionnez jamais de fichier `.env`. Versionnez un `.env.example` aux valeurs vides.
- Utilisez des secrets différents pour le développement, la préproduction et la production.
- Faites la rotation de `SECRET_KEY` avec `SECRET_KEY_FALLBACKS` pour que les utilisateurs restent connectés.
- Si un secret fuit, révoquez-le et remplacez-le d'abord. Le supprimer de l'historique git ne le rend pas sûr de nouveau.
- Gardez les secrets hors des journaux : utilisez `sensitive_variables` et `sensitive_post_parameters`.

Sources : Django, Error reporting ; OWASP, Secrets Management Cheat Sheet.

## 7. Envois de fichiers

- Validez le type et la taille côté serveur. Ne faites jamais confiance au nom de fichier envoyé par le navigateur.
- Ne servez pas les fichiers téléversés depuis la même origine que votre application s'ils peuvent contenir du HTML ou des scripts.
- Gardez les envois hors des répertoires où du code peut s'exécuter.

Source : Django, Security in Django (contenu téléversé par les utilisateurs).

## 8. Dépendances et mises à jour

- Fixez les versions et relisez les mises à jour. Lisez les notes de version de Django pour les correctifs de sécurité et appliquez-les sans tarder ; les versions prises en charge reçoivent les correctifs de sécurité.
- Retirez les paquets inutilisés : chacun élargit la surface d'attaque.

Source : Django, Security policies.

## 9. Journaux et surveillance

- Journalisez les échecs d'authentification et les refus de permission, sans secret.
- Envoyez les erreurs là où une personne les verra (`ADMINS`, un outil de suivi d'erreurs).
- Faites des sauvegardes, et testez une restauration.

Sources : Django, Logging ; Deployment checklist.

## 10. La checklist de mise en production

- [ ] `check --deploy` propre avec les réglages de production
- [ ] `DEBUG = False`, `ALLOWED_HOSTS` défini, `SECRET_KEY` issue de l'environnement
- [ ] Redirection HTTPS, cookies sécurisés, HSTS choisi volontairement
- [ ] Aucun `csrf_exempt`, `|safe`, `mark_safe` ou SQL brut sans explication
- [ ] Chaque vue et chaque objet a une règle d'accès, et elle est testée
- [ ] Aucun secret dans le dépôt ni dans les journaux
- [ ] Envois de fichiers validés et servis en sécurité
- [ ] Dépendances à jour, correctifs de sécurité appliqués
- [ ] Les erreurs sont surveillées, les sauvegardes se restaurent

## Sources

- Django, Deployment checklist : https://docs.djangoproject.com/en/stable/howto/deployment/checklist/
- Django, Security in Django : https://docs.djangoproject.com/en/stable/topics/security/
- Django, Settings reference : https://docs.djangoproject.com/en/stable/ref/settings/
- Django, CSRF : https://docs.djangoproject.com/en/stable/ref/csrf/
- Django, Clickjacking protection : https://docs.djangoproject.com/en/stable/ref/clickjacking/
- Django, Password management : https://docs.djangoproject.com/en/stable/topics/auth/passwords/
- Django, Error reporting : https://docs.djangoproject.com/en/stable/howto/error-reporting/
- Django, Logging : https://docs.djangoproject.com/en/stable/topics/logging/
- Django, Security policies : https://docs.djangoproject.com/en/stable/internals/security/
- Django REST framework, Permissions : https://www.django-rest-framework.org/api-guide/permissions/
- The Twelve-Factor App, Config : https://12factor.net/config
- OWASP, Secrets Management Cheat Sheet : https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- OWASP Top 10 : https://owasp.org/Top10/

## Licence

« Django en production : une checklist de sécurité » par Wesley Domingo est publié sous licence CC BY 4.0 : https://creativecommons.org/licenses/by/4.0/deed.fr
