# Tester un webhook WhatsApp avant production : recette complète | AgenticWhatsup

> Méthode pour tester un webhook WhatsApp avant production : signature, doublons, erreurs et transfert humain.

Source: https://agentic-whatsup.com/fr/blog/tester-webhook-whatsapp-production

---

[Retour au blog](https://agentic-whatsup.com/fr/blog) Recette technique abstraite d’un webhook WhatsApp, image originale dédiée à agentic-whatsup.com.

25 août 202614 min de lectureLaurent Duplat

# Tester un webhook WhatsApp avant production : recette complète

## Réponse courte

> **Réponse courte :** un webhook est prêt quand il authentifie l’événement, répond correctement, supporte une redélivrance et ne crée pas d’effet métier parasite lorsqu’un test échoue.

Le test utile ne cherche pas à faire apparaître un statut vert : il cherche à démontrer ce qui se passe entre la réception d’un événement et son effet métier.

## La décision à prendre avant de configurer quoi que ce soit

Séparez le test de réception du test de traitement métier. Un endpoint peut répondre correctement tout en créant deux tickets, en écrivant une donnée non authentifiée ou en perdant un événement lorsque le service aval est lent. La [documentation WhatsApp](https://whatsappbusiness.com/developers/developer-hub/) fournit le point d’entrée officiel ; la référence du SDK rappelle la vérification GET du challenge et la signature des POST. Les contrôles complémentaires doivent être documentés dans le contrat interne de l’équipe, avec leur propriétaire et la preuve attendue.

Un bon dispositif ne commence pas par le bouton d’une interface. Il commence par une décision observable : quelle donnée est autorisée, quelle action est permise, qui reprend la main, et comment l’équipe saura qu’un événement a été traité. Cette discipline évite de confondre une démonstration réussie avec une intégration exploitable en production.

## 1. Définir le contrat de réception

Avant tout appel, écrivez ce que le endpoint accepte, ce qu’il rejette et ce qu’il doit journaliser. Le contrat couvre la méthode HTTP, la vérification initiale, l’en-tête attendu, le corps brut, le code de réponse et l’identifiant de corrélation.

Cette étape évite de tester seulement un bouton “envoyer un exemple”. Un test utile prouve aussi que la requête ne traverse pas la logique CRM avant la validation de sécurité.

### Contrôle concret

une personne peut expliquer le chemin de la requête sans ouvrir le code.

### Exemple de terrain

Le endpoint reçoit, lit le corps brut, vérifie, valide le schéma minimal, met en file un travail identifié puis répond ; il n’effectue pas une longue synchronisation avant l’accusé de réception.

## 2. Tester le challenge et la signature

Le handshake et les POST n’ont pas exactement le même rôle. Le premier prouve que l’URL répond au mécanisme de vérification ; le second doit être authentifié avant toute écriture. Conservez les secrets côté serveur et ne les mettez jamais dans le navigateur ou un log.

Rejouez une signature correcte, une signature modifiée, un corps modifié et un secret absent. Le résultat attendu doit être explicite : accepter sans effet de bord ou rejeter proprement.

### Contrôle concret

le test négatif montre un refus et l’absence de création de ticket ou de message.

### Exemple de terrain

Une requête dont un seul caractère du corps a changé doit échouer même si l’URL et l’identifiant d’événement sont valides.

## 3. Rejouer sans créer deux fois

Les événements peuvent être livrés à nouveau ou être reçus après un timeout. Votre recette doit donc rejouer le même identifiant et vérifier la réponse, la base de données, la file de travail et la notification humaine.

Le doublon ne doit pas être seulement ignoré en mémoire. Une contrainte ou une opération atomique doit protéger l’écriture lorsque deux workers traitent le même événement presque au même moment.

### Contrôle concret

deux requêtes simultanées aboutissent à un seul effet métier.

### Exemple de terrain

Un statut de livraison répété met à jour la même ligne et ajoute une trace de réception, mais ne crée pas une seconde commande ni une seconde tâche.

## 4. Provoquer les erreurs aval

Un webhook fiable sait quoi faire lorsque le CRM est indisponible, que le schéma est incomplet, que la source de données répond trop tard ou qu’un responsable n’est pas assignable. Testez chaque panne séparément.

Une réponse technique positive ne doit pas masquer un traitement qui n’a jamais eu lieu. Si le système accuse réception avant le traitement, il lui faut une file, une alerte et une stratégie de reprise.

### Contrôle concret

un incident aval est visible sans exposer de contenu sensible et peut être repris.

### Exemple de terrain

Le CRM tombe pendant la réception : l’événement reste dans une file identifiée, aucune réponse client définitive n’est envoyée et une alerte indique l’état à l’équipe.

## 5. Recetter la reprise humaine

Le webhook ne s’arrête pas au code HTTP. Quand l’événement déclenche une conversation, un ticket ou une alerte, la personne doit recevoir le contexte nécessaire, sans ambiguïté sur la prochaine action.

Incluez dans le test une conversation sensible, une information manquante et un client qui demande explicitement un humain. Vérifiez le routage, l’accusé de reprise et le blocage de l’automatisation concurrente.

### Contrôle concret

le responsable qui reçoit la tâche sait pourquoi elle lui arrive et peut la clôturer.

### Exemple de terrain

Une demande de remboursement ne déclenche pas une décision automatique : elle crée une reprise avec résumé, identifiant du dossier et règle d’escalade.

## 6. Décider le go/no-go

La mise en production ne dépend pas du nombre de cases cochées. Elle dépend des scénarios critiques, de la preuve de correction et de la capacité à revenir à un état sûr. Marquez les risques acceptés et ceux qui bloquent.

La décision doit être attribuée. Un développeur peut valider la réception ; le métier doit valider la conséquence client et l’équipe conformité les usages de données qui la concernent.

### Contrôle concret

le rapport contient une conclusion, une date, un propriétaire et les tests non passés.

### Exemple de terrain

Un test de signature négatif non résolu bloque le lancement même si la réception d’un message simple fonctionne.

## La méthode complète, étape par étape

La séquence ci-dessous est volontairement plus stricte qu’un simple tutoriel. Elle permet de prouver ce qui a été testé et de retrouver la cause d’un incident sans demander à une seule personne de se souvenir de toute l’histoire.

### Étape 1 — Créer l’environnement de recette

Utilisez des données fictives ou minimisées, un endpoint isolé et des secrets distincts. Notez la version du code et la configuration testée.

**Preuve à conserver :** URL, version, paramètres non sensibles et date.

### Étape 2 — Capturer un événement valide

Conservez le corps brut sous contrôle d’accès et relevez l’identifiant technique. Vérifiez la réponse et la trace interne.

**Preuve à conserver :** log de corrélation et résultat attendu.

### Étape 3 — Jouer les refus

Modifiez le secret, le corps, le schéma et les en-têtes séparément. Aucun refus ne doit écrire dans le CRM.

**Preuve à conserver :** cas négatifs et absence d’effet de bord.

### Étape 4 — Rejouer et concurrencer

Renvoyez le même événement puis lancez deux traitements proches. Vérifiez l’unicité côté stockage.

**Preuve à conserver :** contrainte ou clé documentée.

### Étape 5 — Valider l’exploitation

Simulez panne aval, alerte, reprise et escalade. Faites lire le rapport à l’opérateur qui prendra la suite.

**Preuve à conserver :** go/no-go attribué.

## Scénarios à jouer avant de considérer le flux fiable

Un scénario de recette décrit une entrée, une décision attendue et un effet de bord autorisé. Une capture d’écran seule ne suffit pas : notez aussi l’identifiant technique, l’heure du test, la réponse HTTP ou métier, la personne qui a validé et la correction appliquée en cas d’écart.

### Scénario 1 — signature valide

**Entrée.** un cas normal arrive dans le flux et contient uniquement les informations que le client ou le système a réellement fournies

**Attendu.** le système applique la règle prévue pour signature valide, sans inventer la valeur manquante et sans déclencher deux fois la même action

**À vérifier.** la trace permet de relier l’entrée, la décision, la sortie et le responsable de la vérification.

### Scénario 2 — signature invalide

**Entrée.** un cas incomplet ou contradictoire arrive dans le flux et contient uniquement les informations que le client ou le système a réellement fournies

**Attendu.** le système applique la règle prévue pour signature invalide, sans inventer la valeur manquante et sans déclencher deux fois la même action

**À vérifier.** la trace permet de relier l’entrée, la décision, la sortie et le responsable de la vérification.

### Scénario 3 — doublon exact

**Entrée.** un cas normal arrive dans le flux et contient uniquement les informations que le client ou le système a réellement fournies

**Attendu.** le système applique la règle prévue pour doublon exact, sans inventer la valeur manquante et sans déclencher deux fois la même action

**À vérifier.** la trace permet de relier l’entrée, la décision, la sortie et le responsable de la vérification.

### Scénario 4 — corps incomplet

**Entrée.** un cas incomplet ou contradictoire arrive dans le flux et contient uniquement les informations que le client ou le système a réellement fournies

**Attendu.** le système applique la règle prévue pour corps incomplet, sans inventer la valeur manquante et sans déclencher deux fois la même action

**À vérifier.** la trace permet de relier l’entrée, la décision, la sortie et le responsable de la vérification.

### Scénario 5 — CRM indisponible

**Entrée.** un cas normal arrive dans le flux et contient uniquement les informations que le client ou le système a réellement fournies

**Attendu.** le système applique la règle prévue pour crm indisponible, sans inventer la valeur manquante et sans déclencher deux fois la même action

**À vérifier.** la trace permet de relier l’entrée, la décision, la sortie et le responsable de la vérification.

### Scénario 6 — demande d’escalade

**Entrée.** un cas incomplet ou contradictoire arrive dans le flux et contient uniquement les informations que le client ou le système a réellement fournies

**Attendu.** le système applique la règle prévue pour demande d’escalade, sans inventer la valeur manquante et sans déclencher deux fois la même action

**À vérifier.** la trace permet de relier l’entrée, la décision, la sortie et le responsable de la vérification.

## Tableau de contrôle réutilisable

| Point de contrôle | Question à poser | Résultat attendu | Responsable |
| --- | --- | --- | --- |
| Authenticité | La requête est-elle vérifiée avant métier ? | Refus sans écriture | Développeur |
| Réponse | L’accusé est-il cohérent ? | Code et trace attendus | Ops |
| Unicité | Le doublon crée-t-il un second effet ? | Une seule écriture | Développeur |
| Reprise | Que se passe-t-il en panne ? | File et alerte | Ops |
| Humain | Qui reprend le cas ? | Propriétaire explicite | Métier |

Ce tableau doit vivre dans l’espace où l’équipe travaille réellement. Une procédure introuvable au moment d’un incident n’est pas une procédure opérationnelle. Versionnez le document, indiquez sa date de revue et rendez visible la personne qui peut l’approuver ou le corriger.

## Erreurs fréquentes et corrections propres

### 1. Tester seulement le bouton Meta

Ajoutez les cas négatifs, le doublon, la panne aval et la reprise humaine.

### 2. Parser avant de vérifier

Conservez le corps brut et authentifiez avant toute transformation qui pourrait modifier la signature.

### 3. Retourner une erreur sans trace

Journalisez un identifiant technique et la raison minimale, sans secret ni contenu inutile.

### 4. Confondre 2xx et traitement terminé

Distinguez réception, mise en file et accomplissement métier.

## Limites à expliquer honnêtement

La recette ne prouve pas que chaque événement futur aura la même structure ni que la plateforme ne changera jamais son comportement. Elle prouve seulement ce qui a été testé dans une configuration donnée. Rejouer un test local n’est pas une garantie de disponibilité, de délivrabilité ou de conformité générale.

Une automatisation peut accélérer une décision répétitive ; elle ne transforme pas une donnée périmée en vérité, une autorisation ambiguë en consentement, ni une intégration non testée en garantie de continuité. Quand l’information manque, la bonne sortie est souvent une demande de précision ou une reprise humaine, pas une réponse plus affirmative.

## Questions fréquentes

## FAQ

### Un test réussi suffit-il pour passer en production ?

Non. Il faut aussi passer les refus, doublons, pannes, données incomplètes et règles de reprise.

### Doit-on conserver le corps complet de chaque webhook ?

Pas nécessairement. Conservez ce qui est utile au diagnostic selon votre politique de données, et protégez les contenus sensibles.

### Pourquoi tester deux workers ?

Parce qu’un doublon peut arriver presque simultanément. Une déduplication en mémoire ne protège pas toujours l’écriture concurrente.

### Que vérifier quand Meta accepte l’URL mais qu’aucun message n’arrive ?

Vérifiez l’abonnement au bon produit, le numéro et l’environnement, la validation de signature, la route et les logs de réception.

### Un code 200 signifie-t-il que le CRM est à jour ?

Non. Il peut seulement signifier que la requête a été reçue ou mise en file. Documentez votre contrat exact.

### Quand faire intervenir le métier ?

Avant le go/no-go, car il valide les conséquences visibles par le client et les règles d’escalade.

## Annexe opérationnelle — Tester un webhook WhatsApp avant production : recette complète

Cette annexe transforme le guide en feuille de contrôle. Elle sépare l’entrée, la décision, la trace et la reprise afin que la procédure reste vérifiable après une interruption ou un changement de configuration.

## Recette de production d’un webhook WhatsApp

### Observation 1

Dans ce scénario, prenez un POST signé, un challenge de vérification ou une erreur du service aval et traitez-le comme événement reçu. Avant toute automatisation, vérifiez l’identifiant de livraison, l’horodatage et la décision prise. Le résultat attendu n’est pas un écran rassurant : il doit permettre à la personne qui exploite l’intégration de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est un ticket ou une écriture créée deux fois. Lorsque la preuve ne suffit pas, la conduite prévue est de mettre le traitement en attente et conserver la trace. Conservez alors le journal de réception et le résultat de chaque scénario; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Décision 2

Dans ce scénario, prenez un POST signé, un challenge de vérification ou une erreur du service aval et traitez-le comme événement reçu. Avant toute automatisation, vérifiez l’identifiant de livraison, l’horodatage et la décision prise. Le résultat attendu n’est pas un écran rassurant : il doit permettre à la personne qui exploite l’intégration de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est un ticket ou une écriture créée deux fois. Lorsque la preuve ne suffit pas, la conduite prévue est de mettre le traitement en attente et conserver la trace. Conservez alors le journal de réception et le résultat de chaque scénario; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Preuve 3

Dans ce scénario, prenez un POST signé, un challenge de vérification ou une erreur du service aval et traitez-le comme événement reçu. Avant toute automatisation, vérifiez l’identifiant de livraison, l’horodatage et la décision prise. Le résultat attendu n’est pas un écran rassurant : il doit permettre à la personne qui exploite l’intégration de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est un ticket ou une écriture créée deux fois. Lorsque la preuve ne suffit pas, la conduite prévue est de mettre le traitement en attente et conserver la trace. Conservez alors le journal de réception et le résultat de chaque scénario; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Exception 4

Dans ce scénario, prenez un POST signé, un challenge de vérification ou une erreur du service aval et traitez-le comme événement reçu. Avant toute automatisation, vérifiez l’identifiant de livraison, l’horodatage et la décision prise. Le résultat attendu n’est pas un écran rassurant : il doit permettre à la personne qui exploite l’intégration de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est un ticket ou une écriture créée deux fois. Lorsque la preuve ne suffit pas, la conduite prévue est de mettre le traitement en attente et conserver la trace. Conservez alors le journal de réception et le résultat de chaque scénario; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Reprise 5

Dans ce scénario, prenez un POST signé, un challenge de vérification ou une erreur du service aval et traitez-le comme événement reçu. Avant toute automatisation, vérifiez l’identifiant de livraison, l’horodatage et la décision prise. Le résultat attendu n’est pas un écran rassurant : il doit permettre à la personne qui exploite l’intégration de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est un ticket ou une écriture créée deux fois. Lorsque la preuve ne suffit pas, la conduite prévue est de mettre le traitement en attente et conserver la trace. Conservez alors le journal de réception et le résultat de chaque scénario; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Revue 6

Dans ce scénario, prenez un POST signé, un challenge de vérification ou une erreur du service aval et traitez-le comme événement reçu. Avant toute automatisation, vérifiez l’identifiant de livraison, l’horodatage et la décision prise. Le résultat attendu n’est pas un écran rassurant : il doit permettre à la personne qui exploite l’intégration de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est un ticket ou une écriture créée deux fois. Lorsque la preuve ne suffit pas, la conduite prévue est de mettre le traitement en attente et conserver la trace. Conservez alors le journal de réception et le résultat de chaque scénario; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Transmission 7

Dans ce scénario, prenez un POST signé, un challenge de vérification ou une erreur du service aval et traitez-le comme événement reçu. Avant toute automatisation, vérifiez l’identifiant de livraison, l’horodatage et la décision prise. Le résultat attendu n’est pas un écran rassurant : il doit permettre à la personne qui exploite l’intégration de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est un ticket ou une écriture créée deux fois. Lorsque la preuve ne suffit pas, la conduite prévue est de mettre le traitement en attente et conserver la trace. Conservez alors le journal de réception et le résultat de chaque scénario; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Contradiction 8

Dans ce scénario, prenez un POST signé, un challenge de vérification ou une erreur du service aval et traitez-le comme événement reçu. Avant toute automatisation, vérifiez l’identifiant de livraison, l’horodatage et la décision prise. Le résultat attendu n’est pas un écran rassurant : il doit permettre à la personne qui exploite l’intégration de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est un ticket ou une écriture créée deux fois. Lorsque la preuve ne suffit pas, la conduite prévue est de mettre le traitement en attente et conserver la trace. Conservez alors le journal de réception et le résultat de chaque scénario; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Traçabilité 9

Dans ce scénario, prenez un POST signé, un challenge de vérification ou une erreur du service aval et traitez-le comme événement reçu. Avant toute automatisation, vérifiez l’identifiant de livraison, l’horodatage et la décision prise. Le résultat attendu n’est pas un écran rassurant : il doit permettre à la personne qui exploite l’intégration de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est un ticket ou une écriture créée deux fois. Lorsque la preuve ne suffit pas, la conduite prévue est de mettre le traitement en attente et conserver la trace. Conservez alors le journal de réception et le résultat de chaque scénario; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Responsabilité 10

Dans ce scénario, prenez un POST signé, un challenge de vérification ou une erreur du service aval et traitez-le comme événement reçu. Avant toute automatisation, vérifiez l’identifiant de livraison, l’horodatage et la décision prise. Le résultat attendu n’est pas un écran rassurant : il doit permettre à la personne qui exploite l’intégration de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est un ticket ou une écriture créée deux fois. Lorsque la preuve ne suffit pas, la conduite prévue est de mettre le traitement en attente et conserver la trace. Conservez alors le journal de réception et le résultat de chaque scénario; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Limite 11

Dans ce scénario, prenez un POST signé, un challenge de vérification ou une erreur du service aval et traitez-le comme événement reçu. Avant toute automatisation, vérifiez l’identifiant de livraison, l’horodatage et la décision prise. Le résultat attendu n’est pas un écran rassurant : il doit permettre à la personne qui exploite l’intégration de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est un ticket ou une écriture créée deux fois. Lorsque la preuve ne suffit pas, la conduite prévue est de mettre le traitement en attente et conserver la trace. Conservez alors le journal de réception et le résultat de chaque scénario; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Clôture 12

Dans ce scénario, prenez un POST signé, un challenge de vérification ou une erreur du service aval et traitez-le comme événement reçu. Avant toute automatisation, vérifiez l’identifiant de livraison, l’horodatage et la décision prise. Le résultat attendu n’est pas un écran rassurant : il doit permettre à la personne qui exploite l’intégration de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est un ticket ou une écriture créée deux fois. Lorsque la preuve ne suffit pas, la conduite prévue est de mettre le traitement en attente et conserver la trace. Conservez alors le journal de réception et le résultat de chaque scénario; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

## Pour aller plus loin sur agentic-whatsup.com

Pour le niveau supérieur, consultez [Vérifier une signature webhook](https://agentic-whatsup.com/fr/blog/verifier-signature-webhook-whatsapp), [Idempotence WhatsApp API](https://agentic-whatsup.com/fr/blog/whatsapp-api-idempotence-definition). Ces pages n’ont pas le même rôle : l’une traite le cadre général, l’autre approfondit une intégration ou un contrôle voisin.

Si votre équipe veut vérifier le flux sur son cas réel, utilisez le [contact de cadrage](https://agentic-whatsup.com/fr/contact) et décrivez le canal, la source de données, le propriétaire de la reprise et le test qui échoue. La demande porte sur le cadrage du processus ; aucun résultat de classement, de délivrabilité ou de conversion ne doit être promis avant mesure.

### Sources vérifiées

[WhatsApp Developer Hub](https://whatsappbusiness.com/developers/developer-hub/) · [WhatsApp Node.js SDK — webhooks](https://whatsapp.github.io/WhatsApp-Nodejs-SDK/api-reference/webhooks/start/)

Les sources ci-dessus établissent les règles ou les capacités documentées. Les matrices, exemples, critères de décision et contrôles proposés dans cet article sont une méthode éditoriale adaptée au cas d’usage ; ils ne constituent pas une certification de la plateforme ni un avis juridique.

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

Agent IA WhatsApp : passation CRM avec résumé vérifiable

14 minLire l'article

[Agent IA WhatsApp : passation CRM avec résumé vérifiable14 minLire l'article](https://agentic-whatsup.com/fr/blog/whatsapp-agent-ia-passation-crm)

Idempotence WhatsApp API : éviter doublons et effets de bord

14 minLire l'article

[Idempotence WhatsApp API : éviter doublons et effets de bord14 minLire l'article](https://agentic-whatsup.com/fr/blog/whatsapp-api-idempotence-definition)

<!-- geo-md-snapshot -->
