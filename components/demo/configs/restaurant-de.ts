import type { SimulatorConfig } from "../WhatsAppSimulator";
import { mergeWithVocalisDE, createFallbackDE } from "./vocalis-features-de";

const RESTAURANT_INTENTS_DE = {
  hallo: {
    text: "Willkommen im **Gourmet IA**! Ich bin Ihr KI-Assistent.\n\nIch kann Ihnen helfen bei:\n- Tischreservierung\n- Tagesmenü ansehen\n- Bestellung zum Mitnehmen\n- Allergen-Informationen\n- Privat-Events organisieren\n\nWas kann ich für Sie tun?",
    delay: 1200,
    quickReplies: [
      { label: "Reservieren", value: "reservierung" },
      { label: "Tagesmenü", value: "speisekarte" },
      { label: "Bestellen", value: "bestellung" },
      { label: "Öffnungszeiten", value: "offnungszeiten" },
    ],
  },
  reservierung: {
    text: "Reservieren wir Ihren Tisch!\n\nBitte teilen Sie mir mit:\n\n**Datum:** Welcher Tag?\n**Uhrzeit:** Um wie viel Uhr?\n**Personen:** Wie viele Personen?\n**Präferenzen:** Terrasse, Innen, Privat, barrierefrei?\n\nZum Beispiel: *\"Samstag 20 Uhr, 4 Personen, Terrasse\"*\n\n**Verfügbarkeiten dieses Wochenende:**\n- Freitag: 19:30, 20:00, 21:00\n- Samstag: 19:00, 20:30, 21:30\n- Sonntag: 12:00, 12:30, 13:00",
    delay: 2000,
    quickReplies: [
      { label: "Samstag 20 Uhr, 4 Pers.", value: "reservierung bestatigen" },
      { label: "Sonntag Mittag, 2 Pers.", value: "reservierung bestatigen" },
      { label: "Anderes Datum", value: "anderes datum" },
      { label: "Allergene?", value: "allergene" },
    ],
  },
  "reservierung bestatigen": {
    text: "Reservierung bestätigt!\n\n**Restaurant:** Le Gourmet IA\n**Datum:** Samstag, 19. April 2026\n**Uhrzeit:** 20:00 Uhr\n**Personen:** 4\n**Platz:** Terrasse\n\nSie erhalten:\n- Sofortige WhatsApp-Bestatigung\n- Erinnerung D-1 um 18 Uhr\n- Erinnerung H-2 am selben Tag\n\nEinen besonderen Wunsch? Geburtstag, Diätvorgaben?",
    delay: 2200,
    quickReplies: [
      { label: "Es ist ein Geburtstag", value: "event" },
      { label: "Vegetarische Optionen?", value: "vegetarisch" },
      { label: "Danke!", value: "danke" },
    ],
  },
  "anderes datum": {
    text: "Hier sind unsere Verfügbarkeiten der Woche:\n\n**Montag:** Geschlossen\n**Dienstag:** 19:00, 20:00, 21:00\n**Mittwoch:** 19:30, 20:30\n**Donnerstag:** 19:00, 20:00, 21:30\n**Freitag:** 19:30, 20:00, 21:00\n**Samstag:** 19:00, 20:30, 21:30\n**Sonntag:** 12:00, 12:30, 13:00\n\nTeilen Sie mir Ihre Präferenz mit!",
    delay: 1600,
    quickReplies: [
      { label: "Donnerstag 20 Uhr", value: "reservierung bestatigen" },
      { label: "Freitag 21 Uhr", value: "reservierung bestatigen" },
    ],
  },
  speisekarte: {
    text: "Hier ist das **Tagesmenü**:\n\n**Vorspeisen:**\n- Butternusskürbissuppe, geröstete Haselnüsse\n- Lachs-Tartar, Avocado, Zitrusfrüchte\n- Burrata, Flaschentomaten, Pesto\n\n**Hauptgerichte:**\n- Wolfsbarschfilet, Safranrisotto\n- 7h-geschmorte Lammkeule, Trüffelpüree\n- Steinpilzrisotto mit 24-Monate-Parmesan\n\n**Desserts:**\n- Schokoladenfondant mit flüssigem Kern\n- Tarte Tatin, Creme fraiche\n- Affinierte Käseplatte\n\n**Komplettes Menü** (Vorspeise + Hauptgericht + Dessert): auf Anfrage",
    delay: 2400,
    quickReplies: [
      { label: "Weinkarte", value: "weinkarte" },
      { label: "Vegetarische Optionen", value: "vegetarisch" },
      { label: "Allergene?", value: "allergene" },
      { label: "Reservieren", value: "reservierung" },
    ],
  },
  allergene: {
    text: "Allergen-Informationen:\n\nUnsere Speisekarte weist systematisch die **14 gesetzlich vorgeschriebenen Allergene** aus:\n\n- Gluten, Krebstiere, Eier, Fisch\n- Erdnüsse, Soja, Milch, Schalenfrüchte\n- Sellerie, Senf, Sesam, Schwefeldioxid\n- Lupinen, Weichtiere\n\n**Anpassungen möglich:**\n- Glutenfreie Gerichte verfügbar\n- Laktosefreie Optionen\n- Gerichte ohne Schalenfrüchte auf Anfrage\n\nBitte geben Sie Ihre Allergien bei der Reservierung an, unser Chef wird Ihr Menü anpassen.",
    delay: 2000,
    quickReplies: [
      { label: "Glutenfrei", value: "vegetarisch" },
      { label: "Tagesmenü", value: "speisekarte" },
      { label: "Reservieren", value: "reservierung" },
    ],
  },
  offnungszeiten: {
    text: "Unsere Öffnungszeiten:\n\n**Dienstag - Freitag:**\n- Mittagessen: 12:00 - 14:30 Uhr\n- Abendessen: 19:00 - 22:30 Uhr\n\n**Samstag:**\n- Nur Abendessen: 19:00 - 23:00 Uhr\n\n**Sonntag:**\n- Brunch: 10:00 - 14:00 Uhr\n\n**Montag:** Geschlossen\n\n**Adresse:** Gastronomiestraße 42, 80333 München\n**Parkplatz:** Valet-Service abends verfügbar\n**Barrierefreiheit:** Ja",
    delay: 1600,
    quickReplies: [
      { label: "Reservieren", value: "reservierung" },
      { label: "Lieferung?", value: "lieferung" },
      { label: "Anfahrt?", value: "offnungszeiten" },
    ],
  },
  lieferung: {
    text: "Lieferoptionen:\n\n**Partnerplattformen:**\n- **Lieferando** — Lieferung 25-35 Min.\n- **Delivery Hero** — Lieferung 20-30 Min.\n- **Wolt** — Lieferung 30-40 Min.\n\n**Click & Collect:**\n- Hier bestellen, im Restaurant abholen\n- Fertig in 20 Min.\n- -10% auf Ihre Bestellung\n\n**Direktlieferung:**\n- Radius 5 km, Mindestbestellwert gilt\n- Liefergebühr: wird an der Kasse angezeigt\n- Kostenlos ab Mindestbestellwert\n\nDie Karte zum Mitnehmen ist 7 Tage/Woche von 11:30 - 22:00 Uhr verfügbar.",
    delay: 2000,
    quickReplies: [
      { label: "Zum Mitnehmen bestellen", value: "bestellung" },
      { label: "Tagesmenü", value: "speisekarte" },
      { label: "Vor Ort reservieren", value: "reservierung" },
    ],
  },
  bestellung: {
    text: "Aufgabe Ihrer Bestellung zum Mitnehmen!\n\nHier unsere **Bestseller**:\n\n1. Gourmet-Truffelburger mit Pommes\n2. Lachs-Poke-Bowl, Edamame, Avocado\n3. Steinpilzrisotto (vegan möglich)\n4. Caesar Salat mit gegrilltem Huhn\n5. Rindfleisch-Tartar, Strohkartoffeln\n\n**Mittagsmenü** (Hauptgericht + Getränk): auf Anfrage\n\nNennen Sie Ihre Auswahl und ich berechne den Gesamtbetrag. Zahlung per Karte online oder vor Ort.",
    delay: 2200,
    quickReplies: [
      { label: "Burger + Pommes", value: "bestellung bestatigen" },
      { label: "Poke-Bowl", value: "bestellung bestatigen" },
      { label: "Vollständige Karte ansehen", value: "speisekarte" },
      { label: "Allergene?", value: "allergene" },
    ],
  },
  "bestellung bestatigen": {
    text: "Bestellung aufgenommen!\n\n**Zusammenfassung:**\n- 1x Gourmet-Truffelburger\n- 1x Pommes — inklusive\n\n**Gesamt:** wird an der Kasse angezeigt\n\n**Abholung:** In 20 Minuten\n**Adresse:** Gastronomiestraße 42, 80333 München\n\nZahlungslink wird per WhatsApp gesendet.\nSie erhalten eine Benachrichtigung wenn es fertig ist!",
    delay: 1800,
    quickReplies: [
      { label: "Danke!", value: "danke" },
    ],
  },
  "gerichtsfoto": {
    text: "Schicken Sie mir ein Foto eines Gerichts und unsere **KI-Vision** identifiziert:\n\n- Name des Gerichts und Zutaten\n- Geschätzter Kaloriengehalt\n- Mögliche Allergene\n- Ideale Weinbegleitung\n\n**Beispiel:**\n*Foto eines Risottos* → \"Steinpilzrisotto, 24-Monate-Parmesan\"\n→ Begleitung: Barolo 2019 oder Meursault\n\nPerfekt um ein Gericht wiederzufinden, das Ihnen gefallen hat, oder unsere Speise-Wein-Empfehlung zu entdecken!",
    delay: 2000,
    quickReplies: [
      { label: "Weinkarte", value: "weinkarte" },
      { label: "Tagesmenü", value: "speisekarte" },
      { label: "Reservieren", value: "reservierung" },
    ],
  },
  bewertung: {
    text: "Ihre Bewertung ist uns sehr wichtig!\n\n**Hinterlassen Sie Ihre Bewertung:**\n\n1. **Google** — Direktlink per WhatsApp gesendet\n2. **TripAdvisor** — Ein Klick genügt\n3. **TheFork** — Ihre Erfahrung bewerten\n\n**Im Gegenzug:**\n- Ein Dessert bei Ihrem nächsten Besuch geschenkt\n- Anmeldung zum Treueprogramm\n- Einladung zu Privatveranstaltungen\n\nIhre Zufriedenheit hat für uns Priorität. Eine negative Bewertung? Unser Chef ruft Sie persönlich zurück.",
    delay: 1800,
    quickReplies: [
      { label: "Google-Bewertung abgeben", value: "bewertung" },
      { label: "Treueprogramm", value: "treueprogramm" },
      { label: "Erneut reservieren", value: "reservierung" },
    ],
  },
  event: {
    text: "Privatveranstaltungen im Gourmet IA:\n\n**Unsere Bereiche:**\n- **Privatsalon** — 8-16 Personen\n- **Gewölbesaal** — 20-40 Personen\n- **Privatisierte Terrasse** — 30-60 Personen\n- **Ganzes Restaurant** — bis zu 80 Personen\n\n**Anlässe:**\n- Geburtstage, Hochzeiten, Verlobungen\n- Seminare, Teambuilding\n- Geschäftsdinner\n\n**Inklusive:**\n- Maßgeschneidertes Menü vom Chef\n- Personalisierte Dekoration\n- Engagierter Service\n- DJ / Animation auf Anfrage\n\nAngebot in 24h.",
    delay: 2400,
    quickReplies: [
      { label: "Angebot anfragen", value: "termin" },
      { label: "Maßgeschneidertes Menü", value: "speisekarte" },
      { label: "Chef kontaktieren", value: "chef kontakt" },
    ],
  },
  treueprogramm: {
    text: "Treueprogramm **Gourmet Club**:\n\n**Wie es funktioniert:**\n- Punkte bei jeder Bestellung\n- 100 Punkte = Rabatt\n\n**Mitgliedervorteile:**\n- Dessert bei Anmeldung geschenkt\n- -15% an Ihrem Geburtstag\n- Bevorzugter Zugang zu Privatveranstaltungen\n- Exklusive Verkostungen (Weine, Saisonmenüs)\n- Bevorzugte Reservierung am Wochenende\n\n**Ihr aktuelles Guthaben:** Melden Sie sich an, um zu beginnen!\n\nKostenlose Anmeldung, direkt hier auf WhatsApp.",
    delay: 2000,
    quickReplies: [
      { label: "Anmelden", value: "reservierung bestatigen" },
      { label: "Reservieren", value: "reservierung" },
      { label: "Tagesmenü", value: "speisekarte" },
    ],
  },
  weinkarte: {
    text: "Unsere **Weinkarte**:\n\n**Weißweine:**\n- Chablis 1er Cru 2021\n- Sancerre, Domaine Vacheron\n- Meursault 2020\n\n**Rotweine:**\n- Saint-Emilion Grand Cru 2018\n- Chateauneuf-du-Pape 2019\n- Barolo DOCG 2017\n\n**Champagner:**\n- Veuve Clicquot Brut\n- Dom Perignon 2012\n- Ruinart Blanc de Blancs\n\n**Speise-Wein-Begleitung:** Unser KI-Sommelier empfiehlt die perfekte Begleitung zu Ihrem Menü.",
    delay: 2200,
    quickReplies: [
      { label: "Begleitung zum Menü", value: "gerichtsfoto" },
      { label: "Tagesmenü", value: "speisekarte" },
      { label: "Reservieren", value: "reservierung" },
    ],
  },
  vegetarisch: {
    text: "Vegetarische & vegane Optionen:\n\n**Vegetarisch:**\n- Burrata, Flaschentomaten, Pesto\n- Steinpilzrisotto mit Parmesan\n- Selbstgemachte Gnocchi, Salbeibutter\n- Dünne Saisongemüsetarte\n\n**Vegan:**\n- Tofu-Poke-Bowl, Edamame, Avocado\n- Steinpilzrisotto (vegane Version)\n- Buddha-Bowl Quinoa, Ofengemüse\n- Hausgemachtes Fruchtsorbet\n\n**Auf Anfrage:** Unser Chef passt jedes Gericht der Karte an. Bitte bei der Reservierung angeben!",
    delay: 2000,
    quickReplies: [
      { label: "Allergene?", value: "allergene" },
      { label: "Vollständige Karte", value: "speisekarte" },
      { label: "Reservieren", value: "reservierung" },
    ],
  },
  "reservierung andern": {
    text: "Reservierung ändern oder stornieren:\n\n**Zum Andern:**\n- Ihren Namen oder Reservierungsnummer angeben\n- Neuer gewünschter Termin\n- Änderung der Personenzahl\n\n**Zum Stornieren:**\n- Kostenlose Stornierung bis zu 2h vorher\n- Danach gilt ein Guthaben von 50%\n\n**No-Show-Regelung:**\n- 2 No-Shows → vorübergehende Sperrung der Online-Reservierung\n\nGeben Sie mir Ihren Namen, ich finde Ihre Reservierung.",
    delay: 1800,
    quickReplies: [
      { label: "Reservierung ändern", value: "reservierung" },
      { label: "Neue Reservierung", value: "reservierung" },
      { label: "Öffnungszeiten", value: "offnungszeiten" },
    ],
  },
  "chef kontakt": {
    text: "Nachricht an den Chef:\n\nUnser Chef **Markus Weber** (Michelin-Stern) steht Ihnen gerne zur Verfügung für:\n\n- **Personalisiertes Menü** — Veranstaltungen, Allergien, Präferenzen\n- **Besonderer Wunsch** — Signaturgericht, außerhalb der Karte\n- **Kochkurse** — Private Sitzungen (4-8 Pers.)\n- **Catering** — Hausveranstaltungen\n\nHinterlassen Sie hier Ihre Nachricht, der Chef antwortet innerhalb von 24h.\n\nOder buchen Sie einen direkten Anruf mit ihm über unseren Kalender.",
    delay: 2000,
    quickReplies: [
      { label: "Personalisiertes Menü", value: "event" },
      { label: "Kochkurs", value: "event" },
      { label: "Reservieren", value: "reservierung" },
    ],
  },
};

const RESTAURANT_KEYWORDS_DE: Record<string, string[]> = {
  hallo: ["hallo", "hi", "guten tag", "guten abend", "hey", "servus", "moin"],
  reservierung: ["reservieren", "reservierung", "tisch", "person", "platz", "booking", "buchen"],
  speisekarte: ["tagesmenu", "menu", "speisekarte", "gericht", "vorspeise", "dessert", "formular", "empfehlung", "spezialitat"],
  allergene: ["glutenfrei", "allergen", "allergie", "gluten", "laktose", "intoleran", "nusse", "erdnusse"],
  offnungszeiten: ["offnungszeit", "uhrzeit", "offnung", "geschlossen", "geoffnet", "wann", "adresse", "parkplatz"],
  lieferung: ["lieferung", "delivery", "lieferando", "wolt", "liefern"],
  bestellung: ["bestellen", "bestellung", "mitnehmen", "takeaway", "take away", "click collect"],
  gerichtsfoto: ["foto", "bild", "identifizieren", "erkennen", "welches gericht"],
  bewertung: ["bewertung", "review", "note", "stern", "kommentar", "feedback", "google bewertung"],
  event: ["event", "veranstaltung", "geburtstag", "privat", "gruppe", "seminar", "hochzeit", "feier", "teambuilding"],
  treueprogramm: ["treue", "loyalty", "punkt", "programm", "club", "vorteil", "rabatt"],
  weinkarte: ["wein", "wine", "flasche", "champagner", "rotwein", "weisswein", "sommelier", "rebsorte"],
  vegetarisch: ["vegetarisch", "vegan", "veggie", "gemuse", "pflanzlich", "ohne fleisch", "plant based"],
  "reservierung andern": ["stornieren", "stornierung", "andern", "wechseln", "verschieben", "no show"],
  "chef kontakt": ["chef", "kuche", "koch", "catering", "kochkurs", "spezial"],
};

const { intents, keywords } = mergeWithVocalisDE(RESTAURANT_INTENTS_DE, RESTAURANT_KEYWORDS_DE);

export const restaurantConfigDE: SimulatorConfig = {
  botName: "Le Gourmet IA",
  botAvatar: "LG",
  welcomeMessage:
    "Willkommen im **Gourmet IA**! Ich bin Ihr KI-Assistent.\n\nIch kann Ihnen helfen bei:\n- Tischreservierung\n- Tagesmenü ansehen\n- Bestellung zum Mitnehmen\n- Weinkarte entdecken\n- Event organisieren\n\nWas wünschen Sie?",
  initialQuickReplies: [
    { label: "Tisch reservieren", value: "reservierung" },
    { label: "Tagesmenü", value: "speisekarte" },
    { label: "Zum Mitnehmen bestellen", value: "bestellung" },
    { label: "Weinkarte", value: "weinkarte" },
    { label: "Öffnungszeiten", value: "offnungszeiten" },
  ],
  intents,
  keywords,
  fallback: createFallbackDE([
    { label: "Reservieren", value: "reservierung" },
    { label: "Menü", value: "speisekarte" },
    { label: "Öffnungszeiten", value: "offnungszeiten" },
    { label: "Vocalis Preise", value: "preis" },
  ]),
};

export default restaurantConfigDE;
