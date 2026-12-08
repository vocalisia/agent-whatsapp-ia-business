# Agent IA WhatsApp : passation CRM avec résumé vérifiable | AgenticWhatsup

> Organiser la passation d’une conversation WhatsApp vers le CRM : résumé, source, propriétaire, action et contrôle humain.

Source: https://agentic-whatsup.com/fr/blog/whatsapp-agent-ia-passation-crm

---

[Retour au blog](https://agentic-whatsup.com/fr/blog) Passation abstraite entre conversation WhatsApp et CRM, image originale dédiée à agentic-whatsup.com.

25 août 202614 min de lectureLaurent Duplat

# Agent IA WhatsApp : passation CRM avec résumé vérifiable

## Réponse courte

> **Réponse courte :** une passation CRM réussie transmet un résumé vérifiable, la source des informations, le propriétaire du dossier et l’action attendue ; elle ne déverse pas tout le chat dans une fiche.

Une passation CRM réussie se reconnaît à la reprise du contexte par la personne suivante, pas au simple envoi d’un champ dans une base.

## La décision à prendre avant de configurer quoi que ce soit

La passation doit répondre à quatre questions : que demande la personne, qu’est-ce qui est confirmé, qu’est-ce qui manque, et que doit faire le propriétaire maintenant ? La [politique WhatsApp](https://whatsappbusiness.com/policy/) autorise l’automatisation dans la fenêtre de service mais exige des voies d’escalade claires. La [CNIL recommande de garder les personnes informées et de maîtriser les données utilisées par les chatbots](https://www.cnil.fr/fr/chatbots-les-conseils-de-la-cnil-pour-respecter-les-droits-des-personnes).

Un bon dispositif ne commence pas par le bouton d’une interface. Il commence par une décision observable : quelle donnée est autorisée, quelle action est permise, qui reprend la main, et comment l’équipe saura qu’un événement a été traité. Cette discipline évite de confondre une démonstration réussie avec une intégration exploitable en production.

## 1. Le résumé comme contrat de reprise

Un résumé utile n’est pas une transcription courte. Il distingue faits dits par la personne, informations consultées et hypothèses à confirmer. Il doit être lisible par quelqu’un qui n’a pas vu l’échange.

Ajoutez le dernier message, le besoin exprimé, les contraintes, les données manquantes, la promesse déjà formulée et l’action attendue. Une équipe doit pouvoir corriger une erreur sans chercher une aiguille dans toute la conversation.

### Contrôle concret

Pour le résumé comme contrat de reprise, écrivez un test avec une entrée valide, une entrée incomplète et une entrée contradictoire. Le résultat attendu doit être lisible par le métier et par la personne qui maintient l’intégration.

### Exemple de terrain

Cas illustratif : l’équipe reçoit une demande liée à le résumé comme contrat de reprise. Elle note la source, choisit une seule règle, indique ce qui reste à confirmer et attribue la suite à un rôle nommé.

## 2. Déclencher au bon moment

Le transfert ne doit pas attendre que l’agent ait épuisé toutes ses questions. Certains signaux doivent interrompre l’automatisation : demande explicite, risque, incertitude ou action qui engage l’entreprise.

Définissez des conditions positives et négatives. Un transfert sans propriétaire crée une file invisible ; un transfert trop précoce crée du travail inutile.

### Contrôle concret

Pour déclencher au bon moment, écrivez un test avec une entrée valide, une entrée incomplète et une entrée contradictoire. Le résultat attendu doit être lisible par le métier et par la personne qui maintient l’intégration.

### Exemple de terrain

Cas illustratif : l’équipe reçoit une demande liée à déclencher au bon moment. Elle note la source, choisit une seule règle, indique ce qui reste à confirmer et attribue la suite à un rôle nommé.

## 3. Relier aux champs CRM

Chaque élément du résumé doit avoir une destination claire : contact, opportunité, tâche, note ou événement. Les champs non mappés restent dans le texte et se perdent à la lecture suivante.

Utilisez des valeurs “inconnu” ou “à confirmer” plutôt qu’une case vide qui ressemble à un oubli.

### Contrôle concret

Pour relier aux champs crm, écrivez un test avec une entrée valide, une entrée incomplète et une entrée contradictoire. Le résultat attendu doit être lisible par le métier et par la personne qui maintient l’intégration.

### Exemple de terrain

Cas illustratif : l’équipe reçoit une demande liée à relier aux champs crm. Elle note la source, choisit une seule règle, indique ce qui reste à confirmer et attribue la suite à un rôle nommé.

## 4. Éviter l’invention

Le résumé doit signaler la source de chaque information importante. Une déduction utile peut être proposée comme hypothèse, jamais comme fait confirmé.

Faites relire des cas contradictoires et mesurez les corrections humaines.

### Contrôle concret

Pour éviter l’invention, écrivez un test avec une entrée valide, une entrée incomplète et une entrée contradictoire. Le résultat attendu doit être lisible par le métier et par la personne qui maintient l’intégration.

### Exemple de terrain

Cas illustratif : l’équipe reçoit une demande liée à éviter l’invention. Elle note la source, choisit une seule règle, indique ce qui reste à confirmer et attribue la suite à un rôle nommé.

## 5. Rendre la reprise visible

Le client doit savoir qu’une personne reprend, tandis que l’équipe doit voir que le dossier est effectivement assigné.

Un état “transfert demandé” n’est pas “transfert accepté”. Conservez les deux.

### Contrôle concret

Pour rendre la reprise visible, écrivez un test avec une entrée valide, une entrée incomplète et une entrée contradictoire. Le résultat attendu doit être lisible par le métier et par la personne qui maintient l’intégration.

### Exemple de terrain

Cas illustratif : l’équipe reçoit une demande liée à rendre la reprise visible. Elle note la source, choisit une seule règle, indique ce qui reste à confirmer et attribue la suite à un rôle nommé.

## 6. Mesurer la qualité

Comptez les passations complètes, corrigées, réassignées et abandonnées. Le volume seul récompense parfois les transferts inutiles.

Échantillonnez les résumés et comparez-les au fil original selon des critères connus.

### Contrôle concret

Pour mesurer la qualité, écrivez un test avec une entrée valide, une entrée incomplète et une entrée contradictoire. Le résultat attendu doit être lisible par le métier et par la personne qui maintient l’intégration.

### Exemple de terrain

Cas illustratif : l’équipe reçoit une demande liée à mesurer la qualité. Elle note la source, choisit une seule règle, indique ce qui reste à confirmer et attribue la suite à un rôle nommé.

## La méthode complète, étape par étape

La séquence ci-dessous est volontairement plus stricte qu’un simple tutoriel. Elle permet de prouver ce qui a été testé et de retrouver la cause d’un incident sans demander à une seule personne de se souvenir de toute l’histoire.

### Étape 1 — Le résumé comme contrat de reprise

Documentez le résumé comme contrat de reprise dans un environnement contrôlé. Commencez par l’état initial, appliquez la règle, vérifiez la sortie et rejouez le cas après une interruption. Si le résultat diffère, ne le classez pas comme détail : recherchez quelle donnée, quelle version ou quel propriétaire a changé.

**Preuve à conserver :** la fiche de recette, la version de la règle et le résultat observé pour le résumé comme contrat de reprise.

### Étape 2 — Déclencher au bon moment

Documentez déclencher au bon moment dans un environnement contrôlé. Commencez par l’état initial, appliquez la règle, vérifiez la sortie et rejouez le cas après une interruption. Si le résultat diffère, ne le classez pas comme détail : recherchez quelle donnée, quelle version ou quel propriétaire a changé.

**Preuve à conserver :** la fiche de recette, la version de la règle et le résultat observé pour déclencher au bon moment.

### Étape 3 — Relier aux champs CRM

Documentez relier aux champs crm dans un environnement contrôlé. Commencez par l’état initial, appliquez la règle, vérifiez la sortie et rejouez le cas après une interruption. Si le résultat diffère, ne le classez pas comme détail : recherchez quelle donnée, quelle version ou quel propriétaire a changé.

**Preuve à conserver :** la fiche de recette, la version de la règle et le résultat observé pour relier aux champs crm.

### Étape 4 — Éviter l’invention

Documentez éviter l’invention dans un environnement contrôlé. Commencez par l’état initial, appliquez la règle, vérifiez la sortie et rejouez le cas après une interruption. Si le résultat diffère, ne le classez pas comme détail : recherchez quelle donnée, quelle version ou quel propriétaire a changé.

**Preuve à conserver :** la fiche de recette, la version de la règle et le résultat observé pour éviter l’invention.

### Étape 5 — Rendre la reprise visible

Documentez rendre la reprise visible dans un environnement contrôlé. Commencez par l’état initial, appliquez la règle, vérifiez la sortie et rejouez le cas après une interruption. Si le résultat diffère, ne le classez pas comme détail : recherchez quelle donnée, quelle version ou quel propriétaire a changé.

**Preuve à conserver :** la fiche de recette, la version de la règle et le résultat observé pour rendre la reprise visible.

## Scénarios à jouer avant de considérer le flux fiable

Un scénario de recette décrit une entrée, une décision attendue et un effet de bord autorisé. Une capture d’écran seule ne suffit pas : notez aussi l’identifiant technique, l’heure du test, la réponse HTTP ou métier, la personne qui a validé et la correction appliquée en cas d’écart.

### Scénario 1 — client sans propriétaire

**Entrée.** un cas normal arrive dans le flux et contient uniquement les informations que le client ou le système a réellement fournies

**Attendu.** le système applique la règle prévue pour client sans propriétaire, sans inventer la valeur manquante et sans déclencher deux fois la même action

**À vérifier.** la trace permet de relier l’entrée, la décision, la sortie et le responsable de la vérification.

### Scénario 2 — résumé incomplet

**Entrée.** un cas incomplet ou contradictoire arrive dans le flux et contient uniquement les informations que le client ou le système a réellement fournies

**Attendu.** le système applique la règle prévue pour résumé incomplet, sans inventer la valeur manquante et sans déclencher deux fois la même action

**À vérifier.** la trace permet de relier l’entrée, la décision, la sortie et le responsable de la vérification.

### Scénario 3 — information contradictoire

**Entrée.** un cas normal arrive dans le flux et contient uniquement les informations que le client ou le système a réellement fournies

**Attendu.** le système applique la règle prévue pour information contradictoire, sans inventer la valeur manquante et sans déclencher deux fois la même action

**À vérifier.** la trace permet de relier l’entrée, la décision, la sortie et le responsable de la vérification.

### Scénario 4 — priorité élevée

**Entrée.** un cas incomplet ou contradictoire arrive dans le flux et contient uniquement les informations que le client ou le système a réellement fournies

**Attendu.** le système applique la règle prévue pour priorité élevée, sans inventer la valeur manquante et sans déclencher deux fois la même action

**À vérifier.** la trace permet de relier l’entrée, la décision, la sortie et le responsable de la vérification.

### Scénario 5 — conversation longue

**Entrée.** un cas normal arrive dans le flux et contient uniquement les informations que le client ou le système a réellement fournies

**Attendu.** le système applique la règle prévue pour conversation longue, sans inventer la valeur manquante et sans déclencher deux fois la même action

**À vérifier.** la trace permet de relier l’entrée, la décision, la sortie et le responsable de la vérification.

### Scénario 6 — reprise confirmée

**Entrée.** un cas incomplet ou contradictoire arrive dans le flux et contient uniquement les informations que le client ou le système a réellement fournies

**Attendu.** le système applique la règle prévue pour reprise confirmée, sans inventer la valeur manquante et sans déclencher deux fois la même action

**À vérifier.** la trace permet de relier l’entrée, la décision, la sortie et le responsable de la vérification.

## Tableau de contrôle réutilisable

| Point de contrôle | Question à poser | Résultat attendu | Responsable |
| --- | --- | --- | --- |
| Entrée | Quelle donnée déclenche la règle ? | Entrée identifiée | Ops |
| Décision | Quelle règle s’applique ? | Décision explicable | Métier |
| Trace | Comment retrouver la preuve ? | Identifiant et date | Responsable |
| Exception | Quand faut-il arrêter ? | Sortie documentée | Supervision |
| Revue | Qui valide l’évolution ? | Version attribuée | Propriétaire |

Ce tableau doit vivre dans l’espace où l’équipe travaille réellement. Une procédure introuvable au moment d’un incident n’est pas une procédure opérationnelle. Versionnez le document, indiquez sa date de revue et rendez visible la personne qui peut l’approuver ou le corriger.

## Erreurs fréquentes et corrections propres

### 1. Automatiser avant de définir la sortie

Décrivez d’abord le résultat attendu et le cas où l’équipe reprend.

### 2. Confondre donnée absente et donnée fausse

Conservez un état explicite “inconnu” ou “à confirmer”.

### 3. Mesurer seulement le volume

Ajoutez qualité, reprise, réouverture et erreurs.

### 4. Copier une règle voisine

Adaptez le contrôle à la source et à l’action propre au scénario.

## Limites à expliquer honnêtement

Ce guide décrit une méthode de conception et de contrôle. Les capacités, interfaces, délais et règles de la plateforme peuvent changer. Vérifiez la documentation applicable à votre compte et ne présentez pas un test local, une réponse automatique ou une synchronisation partielle comme une garantie de continuité.

Une automatisation peut accélérer une décision répétitive ; elle ne transforme pas une donnée périmée en vérité, une autorisation ambiguë en consentement, ni une intégration non testée en garantie de continuité. Quand l’information manque, la bonne sortie est souvent une demande de précision ou une reprise humaine, pas une réponse plus affirmative.

## Questions fréquentes

## FAQ

### Faut-il traiter tous les cas automatiquement pour que agent ia whatsapp : passation crm avec résumé vérifiable soit utile ?

Non. Un système fiable sait dire qu’il ne sait pas, demander une précision et transmettre un contexte exploitable.

### Quelle donnée doit être la source de vérité ?

Celle qui est officiellement responsable de l’état dont dépend l’action. Documentez-la et prévoyez une réconciliation si elle peut être indisponible.

### Comment tester sans exposer de données réelles ?

Utilisez des identifiants fictifs, minimisez les copies et contrôlez les journaux. Réservez les tests réels à une étape validée et observée.

### Que faire lorsqu’un opérateur corrige souvent la sortie ?

Mesurez la correction, identifiez la règle qui manque et mettez à jour le scénario. Ne masquez pas l’écart en supprimant la trace.

### Un outil peut-il garantir la conformité ?

Non. Il peut appliquer des contrôles ; l’organisation reste responsable du cadre, des données, des accès et de la décision.

### Quand demander un cadrage humain ?

Dès qu’une décision engage le client, l’entreprise, un droit d’accès, une promesse de disponibilité ou une donnée incertaine.

## Annexe opérationnelle — du résumé à la tâche CRM réellement reprise

[object Object]

## Atelier de continuité entre agent et CRM

### Observation 1

Dans ce scénario, prenez une intention détectée, une information manquante ou une demande de reprise humaine et traitez-le comme résumé de conversation. Avant toute automatisation, vérifiez le contexte cité, le propriétaire et le prochain geste attendu. Le résultat attendu n’est pas un écran rassurant : il doit permettre à le responsable de la file de reprise de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est une réponse qui oblige le client à tout répéter. Lorsque la preuve ne suffit pas, la conduite prévue est de diriger le cas vers une reprise humaine avec le transcript minimal. Conservez alors le compte-rendu de passation et la file attribuée; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Décision 2

Dans ce scénario, prenez une intention détectée, une information manquante ou une demande de reprise humaine et traitez-le comme résumé de conversation. Avant toute automatisation, vérifiez le contexte cité, le propriétaire et le prochain geste attendu. Le résultat attendu n’est pas un écran rassurant : il doit permettre à le responsable de la file de reprise de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est une réponse qui oblige le client à tout répéter. Lorsque la preuve ne suffit pas, la conduite prévue est de diriger le cas vers une reprise humaine avec le transcript minimal. Conservez alors le compte-rendu de passation et la file attribuée; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Preuve 3

Dans ce scénario, prenez une intention détectée, une information manquante ou une demande de reprise humaine et traitez-le comme résumé de conversation. Avant toute automatisation, vérifiez le contexte cité, le propriétaire et le prochain geste attendu. Le résultat attendu n’est pas un écran rassurant : il doit permettre à le responsable de la file de reprise de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est une réponse qui oblige le client à tout répéter. Lorsque la preuve ne suffit pas, la conduite prévue est de diriger le cas vers une reprise humaine avec le transcript minimal. Conservez alors le compte-rendu de passation et la file attribuée; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Exception 4

Dans ce scénario, prenez une intention détectée, une information manquante ou une demande de reprise humaine et traitez-le comme résumé de conversation. Avant toute automatisation, vérifiez le contexte cité, le propriétaire et le prochain geste attendu. Le résultat attendu n’est pas un écran rassurant : il doit permettre à le responsable de la file de reprise de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est une réponse qui oblige le client à tout répéter. Lorsque la preuve ne suffit pas, la conduite prévue est de diriger le cas vers une reprise humaine avec le transcript minimal. Conservez alors le compte-rendu de passation et la file attribuée; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Reprise 5

Dans ce scénario, prenez une intention détectée, une information manquante ou une demande de reprise humaine et traitez-le comme résumé de conversation. Avant toute automatisation, vérifiez le contexte cité, le propriétaire et le prochain geste attendu. Le résultat attendu n’est pas un écran rassurant : il doit permettre à le responsable de la file de reprise de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est une réponse qui oblige le client à tout répéter. Lorsque la preuve ne suffit pas, la conduite prévue est de diriger le cas vers une reprise humaine avec le transcript minimal. Conservez alors le compte-rendu de passation et la file attribuée; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Revue 6

Dans ce scénario, prenez une intention détectée, une information manquante ou une demande de reprise humaine et traitez-le comme résumé de conversation. Avant toute automatisation, vérifiez le contexte cité, le propriétaire et le prochain geste attendu. Le résultat attendu n’est pas un écran rassurant : il doit permettre à le responsable de la file de reprise de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est une réponse qui oblige le client à tout répéter. Lorsque la preuve ne suffit pas, la conduite prévue est de diriger le cas vers une reprise humaine avec le transcript minimal. Conservez alors le compte-rendu de passation et la file attribuée; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Transmission 7

Dans ce scénario, prenez une intention détectée, une information manquante ou une demande de reprise humaine et traitez-le comme résumé de conversation. Avant toute automatisation, vérifiez le contexte cité, le propriétaire et le prochain geste attendu. Le résultat attendu n’est pas un écran rassurant : il doit permettre à le responsable de la file de reprise de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est une réponse qui oblige le client à tout répéter. Lorsque la preuve ne suffit pas, la conduite prévue est de diriger le cas vers une reprise humaine avec le transcript minimal. Conservez alors le compte-rendu de passation et la file attribuée; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Contradiction 8

Dans ce scénario, prenez une intention détectée, une information manquante ou une demande de reprise humaine et traitez-le comme résumé de conversation. Avant toute automatisation, vérifiez le contexte cité, le propriétaire et le prochain geste attendu. Le résultat attendu n’est pas un écran rassurant : il doit permettre à le responsable de la file de reprise de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est une réponse qui oblige le client à tout répéter. Lorsque la preuve ne suffit pas, la conduite prévue est de diriger le cas vers une reprise humaine avec le transcript minimal. Conservez alors le compte-rendu de passation et la file attribuée; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Traçabilité 9

Dans ce scénario, prenez une intention détectée, une information manquante ou une demande de reprise humaine et traitez-le comme résumé de conversation. Avant toute automatisation, vérifiez le contexte cité, le propriétaire et le prochain geste attendu. Le résultat attendu n’est pas un écran rassurant : il doit permettre à le responsable de la file de reprise de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est une réponse qui oblige le client à tout répéter. Lorsque la preuve ne suffit pas, la conduite prévue est de diriger le cas vers une reprise humaine avec le transcript minimal. Conservez alors le compte-rendu de passation et la file attribuée; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Responsabilité 10

Dans ce scénario, prenez une intention détectée, une information manquante ou une demande de reprise humaine et traitez-le comme résumé de conversation. Avant toute automatisation, vérifiez le contexte cité, le propriétaire et le prochain geste attendu. Le résultat attendu n’est pas un écran rassurant : il doit permettre à le responsable de la file de reprise de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est une réponse qui oblige le client à tout répéter. Lorsque la preuve ne suffit pas, la conduite prévue est de diriger le cas vers une reprise humaine avec le transcript minimal. Conservez alors le compte-rendu de passation et la file attribuée; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Limite 11

Dans ce scénario, prenez une intention détectée, une information manquante ou une demande de reprise humaine et traitez-le comme résumé de conversation. Avant toute automatisation, vérifiez le contexte cité, le propriétaire et le prochain geste attendu. Le résultat attendu n’est pas un écran rassurant : il doit permettre à le responsable de la file de reprise de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est une réponse qui oblige le client à tout répéter. Lorsque la preuve ne suffit pas, la conduite prévue est de diriger le cas vers une reprise humaine avec le transcript minimal. Conservez alors le compte-rendu de passation et la file attribuée; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

### Clôture 12

Dans ce scénario, prenez une intention détectée, une information manquante ou une demande de reprise humaine et traitez-le comme résumé de conversation. Avant toute automatisation, vérifiez le contexte cité, le propriétaire et le prochain geste attendu. Le résultat attendu n’est pas un écran rassurant : il doit permettre à le responsable de la file de reprise de relire le choix sans interpréter les intentions de quelqu’un d’autre. Testez aussi un cas où la donnée arrive en retard ou se contredit. Le risque concret à éviter est une réponse qui oblige le client à tout répéter. Lorsque la preuve ne suffit pas, la conduite prévue est de diriger le cas vers une reprise humaine avec le transcript minimal. Conservez alors le compte-rendu de passation et la file attribuée; cette pièce relie le test, le propriétaire et la décision qui a réellement été prise.

## Pour aller plus loin sur agentic-whatsup.com

Pour le niveau supérieur, consultez [Guide général WhatsApp Business](https://agentic-whatsup.com/fr/blog/whatsapp-business-api-guide-entreprise-2026), [Supervision humaine agent IA WhatsApp](https://agentic-whatsup.com/fr/blog/supervision-humaine-agent-ia-whatsapp). Ces pages n’ont pas le même rôle : l’une traite le cadre général, l’autre approfondit une intégration ou un contrôle voisin.

Si votre équipe veut vérifier le flux sur son cas réel, utilisez le [contact de cadrage](https://agentic-whatsup.com/fr/contact) et décrivez le canal, la source de données, le propriétaire de la reprise et le test qui échoue. La demande porte sur le cadrage du processus ; aucun résultat de classement, de délivrabilité ou de conversion ne doit être promis avant mesure.

### Sources vérifiées

[Meta Business Messaging Policy](https://whatsappbusiness.com/policy/) · [CNIL — chatbots](https://www.cnil.fr/fr/chatbots-les-conseils-de-la-cnil-pour-respecter-les-droits-des-personnes) · [WhatsApp Developer Hub](https://whatsappbusiness.com/developers/developer-hub/)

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

Tester un webhook WhatsApp avant production : recette complète

14 minLire l'article

[Tester un webhook WhatsApp avant production : recette complète14 minLire l'article](https://agentic-whatsup.com/fr/blog/tester-webhook-whatsapp-production)

Idempotence WhatsApp API : éviter doublons et effets de bord

14 minLire l'article

[Idempotence WhatsApp API : éviter doublons et effets de bord14 minLire l'article](https://agentic-whatsup.com/fr/blog/whatsapp-api-idempotence-definition)

<!-- geo-md-snapshot -->
