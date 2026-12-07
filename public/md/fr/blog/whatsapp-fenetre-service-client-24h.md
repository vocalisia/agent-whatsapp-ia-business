# Fenetre de service WhatsApp : regle des 24 h | AgenticWhatsup

> Comprendre la fenetre de service WhatsApp de 24 heures, les templates approuves et la reprise humaine. Definition, cas pratiques et checklist.

Source: https://agentic-whatsup.com/fr/blog/whatsapp-fenetre-service-client-24h

---

[Retour au blog](https://agentic-whatsup.com/fr/blog) Fenetre de service WhatsApp : regle des 24 h

24 juillet 20268 min de lectureLaurent Duplat

# Fenetre de service WhatsApp : regle des 24 h

> **En bref :** la fenetre de service client WhatsApp dure 24 heures apres le dernier message d'un utilisateur. Pendant cette periode, l'entreprise peut repondre dans la conversation. Hors de cette fenetre, un message initie par l'entreprise doit passer par un template approuve et rester conforme au consentement du contact.

## Definition : qu'est-ce que la fenetre de service WhatsApp ?

La **fenetre de service WhatsApp de 24 heures** est la periode ouverte par le dernier message d'un client. Meta indique qu'une entreprise peut repondre sans template tant qu'elle est dans les 24 heures suivant ce dernier message. Une fois la fenetre terminee, une entreprise qui souhaite reprendre contact doit employer un template de message approuve. Cette regle concerne la WhatsApp Business Platform et structure autant le support que les relances ou notifications.

La bonne lecture n'est pas "24 heures pour envoyer n'importe quoi". C'est une regle de contexte : le client a engage une conversation et attend une reponse utile. Le message doit rester lie a sa demande, a son consentement et a un parcours de reprise humain clair.

La source de reference est la [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/), qui precise aussi les exigences d'opt-in, de desinscription et de qualite de l'experience.

## Le fonctionnement en quatre situations

| Situation | Message possible | Controle utile |
| --- | --- | --- |
| Le client vient d'ecrire | Reponse contextualisee dans la conversation | Verifier l'intention et la source metier |
| Le client repond a un message existant | Reponse dans la fenetre ouverte par son message | Eviter de repartir sur une offre sans rapport |
| Plus de 24 heures sans message client | Template approuve, si l'opt-in couvre le message | Verifier categorie, consentement et desinscription |
| Demande sensible ou ambigue | Reprise par une personne | Transmettre le contexte, pas seulement un ticket vide |

Ce tableau donne une regle de decision simple pour une [WhatsApp team inbox](https://agentic-whatsup.com/fr/blog/whatsapp-team-inbox) : l'horodatage ne doit pas rester dans un outil technique. Il doit etre visible au moment ou l'equipe ou l'agent IA redige la prochaine action.

## Pourquoi cette regle change la conception d'un agent IA

Un agent IA ne doit pas seulement produire une phrase correcte. Il doit savoir dans quel cadre il intervient. Avant toute reponse sortante, il lui faut au minimum :

- le dernier message entrant et son horodatage ;

- le statut de consentement du contact ;

- la categorie du message envisage ;

- la source metier qui justifie la reponse ;

- une regle de transfert vers un humain.

Cette approche evite deux erreurs frequentes. La premiere consiste a envoyer une relance libre apres la fermeture de la fenetre. La seconde consiste a utiliser un template pour contourner une absence de consentement. Un template approuve ne remplace pas l'autorisation de contacter la personne.

Pour structurer cette partie, consultez aussi le guide [opt-in et arret des messages WhatsApp](https://agentic-whatsup.com/fr/blog/whatsapp-opt-in-stop-agent-ia) et le [playbook d'automatisation WhatsApp marketing](https://agentic-whatsup.com/fr/blog/whatsapp-marketing-automation-playbook).

## Exemple operationnel : suivi de livraison

Un client ecrit : "Ou en est ma commande ?" L'agent consulte le statut de livraison dans la source e-commerce autorisee et repond dans la fenetre ouverte. S'il faut informer le client le lendemain d'un changement de statut, le systeme doit d'abord verifier que le contact peut recevoir ce type de notification puis utiliser le template adapte.

Le point important est la trace : conversation, source de commande consultee, moment d'envoi, template eventuel et resultat. Cette trace aide l'equipe a expliquer une reponse, corriger une erreur ou traiter une desinscription.

Pour le cas e-commerce, le guide [WhatsApp et suivi de colis](https://agentic-whatsup.com/fr/blog/whatsapp-shopify-suivi-colis) complete cette definition. Pour l'implementation du canal, reportez-vous a [WhatsApp Business API : webhooks et templates](https://agentic-whatsup.com/fr/blog/whatsapp-business-api-webhooks-templates-2026).

## Checklist avant mise en production

- Le dernier message client est stocke avec un horodatage fiable.

- L'inbox affiche clairement si la conversation est encore dans la fenetre de service.

- Les messages sortants hors fenetre sont bloques sans template valide.

- Chaque template est relie a une categorie et a une preuve d'opt-in adaptee.

- Un opt-out bloque les envois suivants et remonte dans le CRM.

- Les demandes litigieuses, medicales, juridiques ou complexes passent a une personne.

- L'equipe teste les cas limites avant d'activer une automatisation a grande echelle.

## Questions frequentes

### Peut-on relancer un client librement apres 24 heures ?

Non. Hors de la fenetre, la politique WhatsApp impose un template approuve pour initier un message. L'entreprise doit aussi avoir une autorisation de contact adaptee au message et respecter toute demande d'arret.

### Un agent IA peut-il repondre pendant la fenetre ?

Oui, l'automatisation est possible dans la fenetre, mais Meta demande aussi une voie d'escalade claire et rapide. Un agent doit donc savoir transmettre une conversation a une personne, avec son contexte.

### Une fenetre de 24 heures prouve-t-elle le consentement marketing ?

Non. La fenetre de service et le consentement sont deux controles distincts. Le premier encadre le moment de la reponse; le second encadre l'autorisation de contacter la personne.

## Pour aller plus loin

- [Templates WhatsApp Business et agent IA](https://agentic-whatsup.com/fr/blog/templates-whatsapp-business-agent-ia)

- [WhatsApp Business API : opt-in et CRM](https://agentic-whatsup.com/fr/blog/whatsapp-business-api-opt-in-crm)

- [WhatsApp marketing automation : opt-in et segmentation](https://agentic-whatsup.com/fr/blog/whatsapp-marketing-automation-opt-in-segmentation)

- [Demander un audit gratuit 30 min](https://agentic-whatsup.com/fr/contact)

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
