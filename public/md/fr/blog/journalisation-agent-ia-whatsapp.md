# Journalisation agent IA WhatsApp : preuves | AgenticWhatsup

> Guide pour journaliser un agent IA WhatsApp sans excès : consentement, conversations, actions, sources, escalades, corrections, conservation et droits des personnes.

Source: https://agentic-whatsup.com/fr/blog/journalisation-agent-ia-whatsapp

---

[Retour au blog](https://agentic-whatsup.com/fr/blog) Écran d'audit et journalisation des actions d'un agent IA WhatsApp.

20 juin 20269 min de lectureLaurent Duplat

# Journalisation agent IA WhatsApp : preuves

> **Réponse courte :** la journalisation d'un agent IA WhatsApp doit prouver ce qui s'est passé sans conserver trop de données. Les logs utiles couvrent consentement, message, réponse, source, action, escalade, correction humaine et retrait.

## Pourquoi journaliser un agent IA WhatsApp

Un agent IA qui agit dans WhatsApp doit laisser une trace. Sans journalisation, impossible de comprendre pourquoi une réponse a été envoyée, quelle source a été utilisée, qui a repris la main ou pourquoi une séquence a continué après un STOP.

Cette page complète [gouvernance agent IA WhatsApp](https://agentic-whatsup.com/fr/blog/gouvernance-agent-ia-whatsapp), [opt-in WhatsApp IA](https://agentic-whatsup.com/fr/blog/whatsapp-opt-in-stop-agent-ia), [supervision humaine WhatsApp IA](https://agentic-whatsup.com/fr/blog/supervision-humaine-agent-ia-whatsapp) et [sécurité données WhatsApp IA](https://agentic-whatsup.com/fr/blog/agent-ia-whatsapp-securite-donnees).

## Les événements à tracer

| Événement | Pourquoi le garder | Exemple |
| --- | --- | --- |
| Opt-in | Prouver la base du contact | Formulaire, conversation entrante, demande client |
| Préférence | Respecter les limites | Service accepté, marketing refusé |
| Message entrant | Comprendre l'intention | Texte, vocal transcrit, photo, document |
| Réponse envoyée | Auditer la qualité | Template, réponse IA, réponse humaine |
| Source utilisée | Vérifier la réponse | FAQ, CRM, catalogue, politique interne |
| Action métier | Suivre l'impact | Ticket, rendez-vous, lead, tâche |
| Escalade | Justifier le transfert | Confiance faible, réclamation, donnée sensible |
| Correction | Améliorer le système | Réponse modifiée par un humain |

La journalisation n'est pas un prétexte pour tout garder. Elle doit servir la preuve, la qualité et les droits des personnes.

## Conservation : garder moins, mais mieux

La CNIL indique, dans ses conseils sur les chatbots, que les données doivent être conservées pendant la durée nécessaire à la finalité du traitement. Elle distingue les cas où les données peuvent être effacées à la fin de la conversation et les cas où une conservation plus longue se justifie, par exemple pour une réclamation.

Traduction opérationnelle :

- ne pas conserver les pièces sensibles sans raison ;

- purger ou masquer ce qui n'est pas utile ;

- séparer les logs techniques et les données personnelles ;

- définir une durée par type de conversation ;

- documenter les exceptions ;

- permettre l'effacement ou la restriction quand le droit applicable l'exige.

## Exemple de trace utile

```
conversation_id: wa_...
contact_id: crm_...
source_opt_in: formulaire_contact
intent: demande_rendez_vous
message_type: texte
response_mode: template_valide
knowledge_source: agenda_crm
action: proposition_creneau
handover: false
retention_policy: support_12_mois
```

Cette trace ne suffit pas à elle seule, mais elle donne déjà une base pour expliquer l'action.

## Journaliser les erreurs

Un bon système trace aussi :

- réponse refusée par un humain ;

- hallucination évitée ;

- source manquante ;

- escalade tardive ;

- template mal choisi ;

- STOP non compris ;

- donnée sensible détectée ;

- plainte ou signalement.

Ces erreurs nourrissent l'amélioration. Elles permettent de corriger les règles, pas seulement de réécrire un prompt.

## Droits des personnes

Le [guide EDPB sur les droits des personnes](https://www.edpb.europa.eu/sme-data-protection-guide/respect-individuals-rights_en) détaille notamment les droits d'accès, rectification, effacement, limitation, portabilité, opposition et certaines garanties contre les décisions entièrement automatisées.

Pour un agent IA WhatsApp, cela implique un système capable de retrouver les conversations d'une personne, les préférences, les actions déclenchées et les suppressions demandées.

## Questions fréquentes

### Faut-il stocker toute la conversation ?

Pas toujours. Il faut conserver ce qui est nécessaire à la finalité, à la qualité et à la preuve. Une conversation commerciale simple, une réclamation et une demande de suppression n'ont pas les mêmes besoins de conservation.

### Les logs techniques suffisent-ils ?

Non. Des logs techniques montrent qu'un appel API a eu lieu. Ils ne prouvent pas toujours pourquoi l'agent a répondu, quelle source a été utilisée ou quel consentement autorisait l'action.

### Qui doit accéder aux journaux ?

Uniquement les personnes qui en ont besoin : support, responsable du traitement, équipe qualité, DPO ou responsable opérationnel selon le contexte. Les accès doivent être limités et traçables.

### Que lire ensuite ?

Lisez [gouvernance agent IA WhatsApp](https://agentic-whatsup.com/fr/blog/gouvernance-agent-ia-whatsapp), [sécurité données WhatsApp IA](https://agentic-whatsup.com/fr/blog/agent-ia-whatsapp-securite-donnees) et [KPI agent IA WhatsApp](https://agentic-whatsup.com/fr/blog/agent-ia-whatsapp-kpi-tableau-bord).

## Pourquoi ce guide est fiable

- Article rédigé par Laurent Duplat et mis à jour à partir des contraintes WhatsApp, RGPD et IA applicables.

- Les recommandations privilégient l'API officielle, l'opt-in, la traçabilité et l'escalade humaine.

- Le périmètre se cadre lors d'un audit gratuit 30 min, avec une recommandation adaptée au contexte.

## Sources utiles

- [Meta - WhatsApp Business Platform](https://whatsappbusiness.com/products/business-platform/) (Officiel) - Référence officielle sur les usages API WhatsApp Business : marketing, commerce, support et routage.

- [Meta - Developer Hub WhatsApp Business](https://whatsappbusiness.com/developers/developer-hub/) (Officiel) - Documentation officielle pour tester, construire et intégrer la plateforme WhatsApp Business.

- [Meta - Policy enforcement WhatsApp Business](https://developers.facebook.com/docs/whatsapp/overview/policy-enforcement) (Officiel) - Référence officielle sur restrictions, retours négatifs, webhooks de violation et qualité de messagerie.

- [Meta - Catalogues WhatsApp Business](https://developers.facebook.com/documentation/business-messaging/whatsapp/catalogs/catalogs-overview/) (Officiel) - Documentation officielle sur les catalogues reliés à WhatsApp Business pour les parcours commerce.

- [Shopify - Flow](https://help.shopify.com/en/manual/shopify-flow) (Officiel) - Documentation officielle Shopify Flow sur les déclencheurs, conditions et actions d'automatisation.

- [CNIL - Systèmes d'IA et RGPD](https://www.cnil.fr/fr/developpement-des-systemes-dia-les-recommandations-de-la-cnil-pour-respecter-le-rgpd) (Institutionnel) - Recommandations CNIL pour concilier IA, innovation et droits des personnes.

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
