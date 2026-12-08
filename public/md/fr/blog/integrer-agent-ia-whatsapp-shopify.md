# Agent IA WhatsApp Shopify : intégration | AgenticWhatsup

> Guide technique pour intégrer un agent IA WhatsApp à Shopify : webhooks, catalogue, commandes, panier abandonné, SAV, opt-in et supervision.

Source: https://agentic-whatsup.com/fr/blog/integrer-agent-ia-whatsapp-shopify

---

[Retour au blog](https://agentic-whatsup.com/fr/blog) Tableau de bord e-commerce Shopify et conversation WhatsApp consultés dans un bureau.

21 avril 2026· Mis à jour 20 juin 202611 min de lectureLaurent Duplat

# Agent IA WhatsApp Shopify : intégration

> **Réponse courte :** une intégration Shopify + agent IA WhatsApp relie les événements boutique, le catalogue, les commandes et le support à une conversation WhatsApp contrôlée. Le sujet n'est pas seulement de brancher une API, mais de décider ce que l'agent peut faire, vérifier et transmettre.

## Le bon rôle de Shopify dans l'agent

Shopify devient la source opérationnelle : produits, variantes, stocks visibles, commandes, clients, tags, retours et événements. WhatsApp devient le canal où le client pose ses questions. L'agent fait le pont entre les deux, sans inventer une information absente.

Cette page complète la page pilier [automatisation WhatsApp e-commerce](https://agentic-whatsup.com/fr/blog/automatisation-whatsapp-ecommerce) et renvoie vers trois parcours Shopify : [panier abandonné](https://agentic-whatsup.com/fr/blog/whatsapp-shopify-integration-panier-abandonne), [catalogue conversationnel](https://agentic-whatsup.com/fr/blog/whatsapp-shopify-integration-catalogue) et [SAV commandes et retours](https://agentic-whatsup.com/fr/blog/whatsapp-shopify-integration-sav).

## Architecture simple

```
Shopify events
-> Webhook sécurisé
-> Orchestrateur AgenticWhatsup
-> WhatsApp Business Platform
-> Conversation client
-> CRM / helpdesk / journal d'audit
```

Les [webhooks Shopify](https://shopify.dev/docs/apps/build/webhooks) sont utiles pour réagir à des événements proches du temps réel. Shopify Flow peut aussi piloter des workflows internes. Côté WhatsApp, la [documentation Meta sur les catalogues](https://developers.facebook.com/documentation/business-messaging/whatsapp/catalogs/catalogs-overview/) rappelle qu'un catalogue est un inventaire structuré relié au compte WhatsApp Business.

## Les événements à connecter

| Événement | Usage WhatsApp | Contrôle nécessaire |
| --- | --- | --- |
| Panier abandonné | relance utile et réponse aux objections | opt-in, fréquence, STOP |
| Commande créée | confirmation et clarification | pas de message inutile |
| Commande mise à jour | suivi, retard, changement | source de statut fiable |
| Retour demandé | qualification, photo, motif | escalade si litige |
| Produit mis à jour | conseil produit et disponibilité | éviter les données périmées |

Un événement ne doit pas déclencher automatiquement un message. Il doit d'abord passer par une règle : contexte, consentement, utilité, risque, historique client.

## Ce que l'agent peut lire

Un agent bien cadré peut consulter :

- résumé de commande ;

- statut de traitement ;

- informations produit utiles ;

- historique des échanges ;

- tags client ;

- ticket support existant ;

- règles internes de retour ou d'échange ;

- préférences de langue.

Il ne doit pas afficher d'information sensible inutilement. Il ne doit pas non plus répondre depuis un catalogue obsolète ou un champ interne incompris.

## Templates et conversations libres

Les templates WhatsApp sont utiles pour ouvrir une conversation dans un cadre contrôlé : confirmation, relance autorisée, mise à jour, demande d'information. La conversation libre prend le relais quand le client répond. L'agent doit alors comprendre le contexte, mais aussi respecter les limites définies.

À lire ensuite : [templates WhatsApp Business](https://agentic-whatsup.com/fr/blog/templates-whatsapp-business-agent-ia) et [supervision humaine WhatsApp IA](https://agentic-whatsup.com/fr/blog/supervision-humaine-agent-ia-whatsapp).

## Tests avant lancement

Avant toute mise en production, testez :

- commande introuvable ;

- client sans opt-in marketing ;

- produit indisponible ;

- demande de retour avec photo floue ;

- changement d'adresse tardif ;

- client mécontent ;

- demande hors politique interne ;

- STOP ou opposition ;

- escalade vers l'équipe.

Ces tests révèlent souvent les vrais chantiers : règles internes floues, champs Shopify incomplets, helpdesk non relié ou textes de réponse trop longs.

## Questions fréquentes

### Shopify Flow suffit-il ?

Shopify Flow automatise des tâches et workflows. Un agent IA WhatsApp ajoute la compréhension conversationnelle, le contexte client, les réponses en langage naturel et l'escalade humaine.

### Faut-il synchroniser tout le catalogue ?

Non. Il faut synchroniser ce que l'agent a le droit d'utiliser : produits visibles, descriptions validées, disponibilité exploitable et règles de recommandation.

### Peut-on commencer par le SAV ?

Oui. Le suivi commande et les retours simples sont souvent un bon point de départ, car les sources sont claires et les gains de qualité se voient vite.

### Où cadrer l'intégration ?

Le plus sûr est de partir d'un échantillon de commandes et conversations réelles. Demandez un [audit gratuit 30 min](https://agentic-whatsup.com/fr/contact) pour définir le premier parcours Shopify utile.

## Pourquoi ce guide est fiable

- Article rédigé par Laurent Duplat et mis à jour à partir des contraintes WhatsApp, RGPD et IA applicables.

- Les recommandations privilégient l'API officielle, l'opt-in, la traçabilité et l'escalade humaine.

- Le périmètre se cadre lors d'un audit gratuit 30 min, avec une recommandation adaptée au contexte.

## Sources utiles

- [Meta - WhatsApp Business Platform](https://whatsappbusiness.com/products/business-platform/) (Officiel) - Référence officielle sur les usages API WhatsApp Business : marketing, commerce, support et routage.

- [Meta - Developer Hub WhatsApp Business](https://whatsappbusiness.com/developers/developer-hub/) (Officiel) - Documentation officielle pour tester, construire et intégrer la plateforme WhatsApp Business.

- [Meta - Policy enforcement WhatsApp Business](https://developers.facebook.com/docs/whatsapp/overview/policy-enforcement) (Officiel) - Référence officielle sur restrictions, retours négatifs, webhooks de violation et qualité de messagerie.

- [Meta - Catalogues WhatsApp Business](https://developers.facebook.com/documentation/business-messaging/whatsapp/catalogs/catalogs-overview/) (Officiel) - Documentation officielle sur les catalogues reliés à WhatsApp Business pour les parcours commerce.

- [Shopify - Webhooks](https://shopify.dev/docs/apps/build/webhooks) (Officiel) - Documentation officielle Shopify pour réagir aux événements de boutique via webhooks.

- [Shopify - Flow](https://help.shopify.com/en/manual/shopify-flow) (Officiel) - Documentation officielle Shopify Flow sur les déclencheurs, conditions et actions d'automatisation.

## À lire ensuite

- [Automatisation WhatsApp e-commerce](https://agentic-whatsup.com/fr/blog/automatisation-whatsapp-ecommerce)

- [Panier abandonné Shopify WhatsApp](https://agentic-whatsup.com/fr/blog/whatsapp-shopify-integration-panier-abandonne)

- [Catalogue Shopify WhatsApp](https://agentic-whatsup.com/fr/blog/whatsapp-shopify-integration-catalogue)

- [SAV Shopify WhatsApp](https://agentic-whatsup.com/fr/blog/whatsapp-shopify-integration-sav)

- [Suivi commande WhatsApp e-commerce](https://agentic-whatsup.com/fr/blog/agent-ia-whatsapp-ecommerce-suivi-commande)

- [Fidélisation WhatsApp e-commerce](https://agentic-whatsup.com/fr/blog/agent-ia-whatsapp-ecommerce-fidelisation)

- [Gouvernance agent IA WhatsApp](https://agentic-whatsup.com/fr/blog/gouvernance-agent-ia-whatsapp)

- [Opt-in WhatsApp IA](https://agentic-whatsup.com/fr/blog/whatsapp-opt-in-stop-agent-ia)

Prêt à automatiser votre WhatsApp ?

Rendez-vous de 30 minutes — proposition sous 48h.

[Prendre RDV](https://agentic-whatsup.com/fr/contact)

## Autres articles qui pourraient vous intéresser

Modèle d'opt-in WhatsApp B2B : texte, preuve et STOP

14 minLire l'article

[Modèle d'opt-in WhatsApp B2B : texte, preuve et STOP14 minLire l'article](https://agentic-whatsup.com/fr/blog/modele-opt-in-whatsapp-b2b)

Tester un webhook WhatsApp avant production : recette complète

14 minLire l'article

[Tester un webhook WhatsApp avant production : recette complète14 minLire l'article](https://agentic-whatsup.com/fr/blog/tester-webhook-whatsapp-production)

Agent IA WhatsApp : passation CRM avec résumé vérifiable

14 minLire l'article

[Agent IA WhatsApp : passation CRM avec résumé vérifiable14 minLire l'article](https://agentic-whatsup.com/fr/blog/whatsapp-agent-ia-passation-crm)

<!-- geo-md-snapshot -->
