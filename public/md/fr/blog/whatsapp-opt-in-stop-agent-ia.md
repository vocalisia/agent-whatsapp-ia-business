# Opt-in WhatsApp IA : consentement et STOP | AgenticWhatsup

> Guide pratique pour gérer opt-in, retrait, STOP, préférences marketing et droits des personnes dans un agent IA WhatsApp Business.

Source: https://agentic-whatsup.com/fr/blog/whatsapp-opt-in-stop-agent-ia

---

[Retour au blog](https://agentic-whatsup.com/fr/blog) Smartphone WhatsApp affichant une demande STOP et un poste de travail de consentement client.

20 juin 20269 min de lectureLaurent Duplat

# Opt-in WhatsApp IA : consentement et STOP

> **Réponse courte :** l'opt-in WhatsApp IA doit prouver pourquoi un contact peut recevoir un message, pour quel usage, avec quel retrait possible. Le mot STOP, les préférences marketing et les droits RGPD doivent être compris par l'agent, tracés et synchronisés dans le CRM.

## Pourquoi l'opt-in est une brique de gouvernance

Un agent IA WhatsApp devient dangereux quand il sait relancer mais ne sait pas s'arrêter. La qualité du système ne dépend donc pas seulement du modèle : elle dépend aussi de la preuve de consentement, des préférences, du retrait et du respect du contexte.

Cette page appartient au cocon [gouvernance agent IA WhatsApp](https://agentic-whatsup.com/fr/blog/gouvernance-agent-ia-whatsapp). Elle complète les guides [campagnes WhatsApp automation RGPD](https://agentic-whatsup.com/fr/blog/campagnes-whatsapp-automation-rgpd), [WhatsApp IA, RGPD et AI Act](https://agentic-whatsup.com/fr/blog/whatsapp-ia-rgpd-ai-act-suisse) et [templates WhatsApp Business](https://agentic-whatsup.com/fr/blog/templates-whatsapp-business-agent-ia).

## Service, marketing et reprise de conversation

Toutes les conversations WhatsApp ne se valent pas.

| Cas | Exemple | Règle pratique |
| --- | --- | --- |
| Service demandé | Confirmation de rendez-vous, suivi de commande, support ouvert | Répondre dans le cadre de la demande et garder une trace |
| Marketing | Relance commerciale, annonce, campagne, réactivation | Exiger une préférence claire et une sortie simple |
| Conversation entrante | Le client écrit d'abord | Répondre utilement, puis demander l'accord avant les relances futures |
| Contact importé | Fichier CRM, salon, ancien client | Vérifier la base et éviter toute relance non attendue |

La documentation officielle WhatsApp Business met en avant l'opt-in et les ressources de conformité dans son Developer Hub. Pour une équipe, cela signifie que l'agent doit lire les préférences avant d'envoyer, pas seulement après une plainte.

## Ce que le CRM doit stocker

Un CRM prêt pour WhatsApp IA doit garder des champs simples :

- source de l'opt-in ;

- date et canal d'obtention ;

- périmètre autorisé : service, marketing, rendez-vous, support ;

- langue préférée ;

- statut STOP ou désabonné ;

- dernière demande liée aux droits des personnes ;

- preuve de l'information donnée au contact ;

- propriétaire interne du contact.

Sans ces champs, l'agent risque d'envoyer un bon message à la mauvaise personne, ou un message correct dans un contexte interdit.

## Gérer STOP et les demandes équivalentes

Un agent IA ne doit pas comprendre seulement “STOP”. Il doit reconnaître les variantes naturelles :

- “arrêtez de m'écrire” ;

- “supprimez mon numéro” ;

- “je ne veux plus recevoir vos messages” ;

- “unsubscribe” ;

- “ne me relancez plus” ;

- “effacez mes données”.

Chaque message doit déclencher une action : marquer le contact, arrêter les séquences, informer l'utilisateur et, si nécessaire, ouvrir une tâche de vérification humaine.

Le [guide EDPB sur les droits des personnes](https://www.edpb.europa.eu/sme-data-protection-guide/respect-individuals-rights_en) rappelle qu'une personne peut demander l'effacement, la restriction, la rectification ou s'opposer au traitement, notamment en marketing direct.

## Modèle de message sobre

Un bon message de relance WhatsApp doit rester attendu et facile à quitter :

```
Bonjour {{prenom}}, je reviens au sujet de votre demande {{sujet}}.
Souhaitez-vous que je vous aide à finaliser la prochaine étape ?
Répondez STOP si vous ne voulez plus recevoir ce type de message.
```

Ce format ne cherche pas à forcer l'interaction. Il rappelle le contexte, propose une aide et donne une sortie claire.

## Les erreurs fréquentes

### Transformer WhatsApp en email bis

WhatsApp est plus direct qu'un email. Une campagne trop fréquente ou mal contextualisée abîme vite la confiance. L'agent doit privilégier moins de messages, mieux ciblés.

### Mélanger consentement et intérêt commercial

Un prospect intéressé par une demande précise n'a pas forcément accepté des campagnes futures. Le CRM doit séparer l'échange en cours et les messages marketing.

### Oublier les préférences après transfert humain

Si un agent humain reçoit un STOP mais que l'automatisation continue, le système perd sa crédibilité. Le retrait doit être global : agent IA, CRM, campagnes, séquences et outils connectés.

### Ne pas tester les synonymes

Les clients n'utilisent pas toujours le mot prévu. Le système doit comprendre les formulations naturelles, les fautes et les messages courts.

## Questions fréquentes

### Un opt-in verbal suffit-il ?

Il peut être utile dans certains contextes, mais il doit être tracé. Le minimum opérationnel est de conserver la source, la date, le canal, le périmètre accepté et la personne ou le système qui l'a enregistré.

### STOP doit-il bloquer toutes les conversations ?

Il doit au minimum arrêter les messages non nécessaires et les campagnes. Pour une demande de support en cours, une réponse de clôture ou de confirmation peut rester pertinente, mais le système doit éviter les relances futures.

### Peut-on relancer un ancien client ?

Seulement si le contexte, la base juridique et la préférence de contact le permettent. La meilleure approche consiste à segmenter prudemment et à offrir une sortie claire dès le premier message.

### Où relier cette page ?

Reliez-la à la [gouvernance agent IA WhatsApp](https://agentic-whatsup.com/fr/blog/gouvernance-agent-ia-whatsapp), aux [templates WhatsApp Business](https://agentic-whatsup.com/fr/blog/templates-whatsapp-business-agent-ia), à la [qualité du numéro WhatsApp](https://agentic-whatsup.com/fr/blog/qualite-numero-whatsapp-business-ia) et au [guide RGPD WhatsApp IA](https://agentic-whatsup.com/fr/blog/rgpd-whatsapp-ia-guide).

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

- [Agent IA WhatsApp Shopify](https://agentic-whatsup.com/fr/blog/integrer-agent-ia-whatsapp-shopify)

- [Panier abandonné Shopify WhatsApp](https://agentic-whatsup.com/fr/blog/whatsapp-shopify-integration-panier-abandonne)

- [Catalogue Shopify WhatsApp](https://agentic-whatsup.com/fr/blog/whatsapp-shopify-integration-catalogue)

- [SAV Shopify WhatsApp](https://agentic-whatsup.com/fr/blog/whatsapp-shopify-integration-sav)

- [Suivi commande WhatsApp e-commerce](https://agentic-whatsup.com/fr/blog/agent-ia-whatsapp-ecommerce-suivi-commande)

- [Fidélisation WhatsApp e-commerce](https://agentic-whatsup.com/fr/blog/agent-ia-whatsapp-ecommerce-fidelisation)

- [Gouvernance agent IA WhatsApp](https://agentic-whatsup.com/fr/blog/gouvernance-agent-ia-whatsapp)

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
