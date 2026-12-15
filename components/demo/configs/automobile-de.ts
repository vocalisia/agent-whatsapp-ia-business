import type { SimulatorConfig, BotResponse } from "../WhatsAppSimulator";
import { mergeWithVocalisDE, createFallbackDE } from "./vocalis-features-de";

const sectorIntents: Record<string, BotResponse> = {
  hallo: {
    text: "Willkommen bei **AutoPrestige** ! Ich bin Ihr KI-Assistent.\n\nIch kann Ihnen helfen bei :\n- Dem idealen Fahrzeug finden\n- Probefahrt reservieren\n- Inzahlungnahme schätzen\n- Finanzierung simulieren\n\nWonach suchen Sie ?",
    delay: 1000,
    quickReplies: [
      { label: "Fahrzeug suchen", value: "fahrzeug" },
      { label: "Probefahrt", value: "probefahrt" },
      { label: "Inzahlungnahme", value: "inzahlungnahme" },
      { label: "Finanzierung", value: "finanzierung" },
    ],
  },

  fahrzeug: {
    text: "**Fahrzeugsuche AutoPrestige** :\n\nBitte teilen Sie uns Ihre Kriterien mit :\n\n**Unsere Kategorien :**\n- Kleinwagen\n- Limousinen\n- SUV & Crossover\n- Sportwagen\n- Elektro & Hybrid\n\n**Diese Woche im Angebot :**\n- **BMW 3er 320d** — 2024 | 12.000 km\n- **Mercedes GLC 300e** — 2025 | 5.000 km\n- **Audi A4 Avant** — 2024 | 18.000 km\n- **Tesla Model 3** — 2025 | 3.200 km\n\nWelche Fahrzeugkategorie interessiert Sie ?",
    delay: 2200,
    quickReplies: [
      { label: "SUV", value: "fahrzeug" },
      { label: "Elektro", value: "fahrzeug" },
      { label: "Probefahrt", value: "probefahrt" },
      { label: "Finanzierung", value: "finanzierung" },
    ],
  },

  probefahrt: {
    text: "**Probefahrt reservieren** :\n\nErleben Sie das Fahrerlebnis vor dem Kauf !\n\n**Fahrzeuge für Probefahrten :**\n- BMW 3er — Limousine, Diesel/Benzin\n- Mercedes GLC — Plug-in-Hybrid-SUV\n- Audi A4 Avant — Premium Kombi\n- Tesla Model 3 — 100 % Elektro\n- VW Tiguan — Deutsches SUV\n\n**Nächste Termine :**\n- Samstag, 19. April — 10, 14, 16 Uhr\n- Montag, 21. April — 9, 11, 15 Uhr\n- Dienstag, 22. April — 10, 14 Uhr\n\n**Dauer :** 30 Minuten begleitete Fahrt\n**Dokumente :** Gültiger Führerschein\n\nWelches Fahrzeug und welcher Termin ?",
    delay: 2000,
    quickReplies: [
      { label: "BMW Sa 10 Uhr", value: "probefahrt bestatigen" },
      { label: "Tesla Mo 11 Uhr", value: "probefahrt bestatigen" },
      { label: "Anderes Fahrzeug", value: "fahrzeug" },
      { label: "Anderer Termin", value: "probefahrt" },
    ],
  },

  "probefahrt bestatigen": {
    text: "Probefahrt bestätigt !\n\n**Fahrzeug :** BMW 3er 320d\n**Datum :** Samstag, 19. April 2026\n**Uhrzeit :** 10:00 Uhr (30 Min)\n**Adresse :** AutoPrestige — Autohaus Hauptstraße 120\n\n**Begleitung :** Thomas M. (Verkaufsberater)\n\nSie erhalten :\n- Bestätigung per WhatsApp\n- Erinnerung am Vorabend\n- Anfahrt + Parkplatz\n\nBitte Führerschein mitbringen.\nBis Samstag !",
    delay: 1800,
    quickReplies: [
      { label: "Danke !", value: "danke" },
      { label: "Finanzierung", value: "finanzierung" },
    ],
  },

  finanzierung: {
    text: "**Finanzierungsrechner AutoPrestige** :\n\nBeispiel für einen **BMW 3er** :\n\n**Klassischer Kredit :**\n- Anzahlung : auf Anfrage\n- Laufzeit : 48 Monate\n- Rate : auf Anfrage\n- Effektivzins : 4,9 %\n\n**Leasing :**\n- Anzahlung : auf Anfrage\n- Laufzeit : 36 Monate / 15.000 km/Jahr\n- Rate : auf Anfrage\n- Restwert : auf Anfrage\n\n**Full-Service-Leasing :**\n- Alles inklusive (Versicherung + Wartung)\n- Laufzeit: 36 Monate\n\nUnsere Partner : **Deutsche Bank, Santander, VW Bank**\nAntwort innerhalb von **24 Stunden**. Persönliche Simulation gewünscht ?",
    delay: 2400,
    quickReplies: [
      { label: "Personl. Simulation", value: "finanzierung" },
      { label: "Leasing-Details", value: "finanzierung" },
      { label: "Probefahrt", value: "probefahrt" },
      { label: "Inzahlungnahme", value: "inzahlungnahme" },
    ],
  },

  inzahlungnahme: {
    text: "**Inzahlungnahme AutoPrestige** :\n\nFür die Schätzung Ihres Fahrzeugs benötige ich :\n- Marke und Modell\n- Erstzulassungsjahr\n- Kilometerstand\n- Antrieb (Benzin/Diesel/Hybrid/Elektro)\n\n**Schätzungsbeispiel :**\n- VW Golf VIII — 2021 — 45.000 km — Diesel\n- **Schätzwert :** nach Besichtigung\n\n**Unser Versprechen :**\n- Kostenlose & unverbindliche Schätzung\n- Preis garantiert für **7 Tage**\n- Ankauf auch ohne Kauf bei uns\n- Überweisung innerhalb **48 Stunden** nach Einigung\n\nSchicken Sie mir die Daten oder ein Foto Ihres Fahrzeugs !",
    delay: 2000,
    quickReplies: [
      { label: "Foto senden", value: "fahrzeugfoto" },
      { label: "Fahrzeuge im Bestand", value: "fahrzeug" },
      { label: "Finanzierung", value: "finanzierung" },
      { label: "Zurück zur Übersicht", value: "hallo" },
    ],
  },

  fahrzeugfoto: {
    text: "Danke für das Foto ! **KI-Analyse läuft**...\n\n**Analyseergebnis :**\n\n- **Erkanntes Fahrzeug :** Volkswagen Golf IV — 2020\n- **Karosseriezustand :** Gut (kleiner Kratzer Beifahrertür)\n- **Lackzustand :** Sehr gut (Farbe Platingrau)\n- **Felgen :** Guter Zustand, 1 leichte Schramme\n\n**KI-Schatzung :** nach Besichtigung\n\n**Für genauere Schätzung :**\n- Genauen Kilometerstand ?\n- Scheckheft gepflegt ?\n- Hauptuntersuchung (HU) gültig ?\n\nEin Experte kann innerhalb von **24 Stunden** nach Sichtprüfung bestätigen.",
    delay: 2800,
    quickReplies: [
      { label: "Inzahlungnahme bestätigen", value: "inzahlungnahme" },
      { label: "Sichtprüfung", value: "inzahlungnahme" },
      { label: "Neuwagen ansehen", value: "fahrzeug" },
      { label: "Zurück zur Übersicht", value: "hallo" },
    ],
  },

  wartung: {
    text: "**Werkstatt AutoPrestige** :\n\n**Unsere Leistungen :**\n- **Inspektion komplett** (Ölwechsel + Filter + Diagnose)\n- **Ölwechsel** (Öl + Filter)\n- **Reifen** (Montage + Auswuchten inklusive)\n- **Bremsen** (Vorderbremsbeläge)\n- **Klimaanlage** (Befüllung + Desinfektion)\n- **Spurvermessung**\n\n**Nächste Termine :**\n- Montag, 21. April — 8, 10, 14 Uhr\n- Mittwoch, 23. April — 9, 11 Uhr\n- Freitag, 25. April — 8, 15 Uhr\n\n**Kostenloses Leihfahrzeug** für Arbeiten > 2 Stunden.\n\nWelche Leistung möchten Sie ?",
    delay: 2200,
    quickReplies: [
      { label: "Inspektion", value: "wartung bestatigen" },
      { label: "Reifen", value: "wartung bestatigen" },
      { label: "Wartungserinnerung", value: "wartungserinnerung" },
      { label: "Zurück zur Übersicht", value: "hallo" },
    ],
  },

  "wartung bestatigen": {
    text: "Werkstatttermin bestätigt !\n\n**Leistung :** Inspektion komplett\n**Datum :** Montag, 21. April 2026 — 8:00 Uhr\n**Geschätzte Dauer :** 2,5 Stunden\n**Leihfahrzeug :** Ja (VW Polo)\n\n**Inklusive :**\n- Motorölwechsel\n- Filterwechsel (Luft, Öl, Innenraum)\n- Elektronikdiagnose (32 Punkte)\n- Flüssigkeiten + Beleuchtung\n\n**Preis :** auf Anfrage\n\nWhatsApp-Erinnerung am Vorabend. Bitte Fahrzeugschein mitbringen.",
    delay: 1800,
    quickReplies: [
      { label: "Danke !", value: "danke" },
      { label: "Termin absagen", value: "wartung" },
    ],
  },

  wartungserinnerung: {
    text: "**Automatische Wartungserinnerungen** :\n\nUnsere KI verfolgt den Zustand Ihres Fahrzeugs :\n\n**Ihr Fahrzeug :** BMW 3er — 2024\n\n**Anstehende Wartungen :**\n- **Inspektion** — In 2.200 km (geplant Mai 2026)\n- **Reifen** — Abrieb 40 %, Wechsel geplant August 2026\n- **HU (TÜV)** — Fällig September 2026\n- **Bremsbeläge** — OK, Prüfung in 15.000 km\n\n**Aktive Alerts :**\n- WhatsApp 30 Tage vor Fälligkeitsdatum\n- SMS 7 Tage vorher\n- Automatische Terminvorschlag\n\nMöchten Sie Ihre Alerts anpassen ?",
    delay: 2000,
    quickReplies: [
      { label: "Alerts anpassen", value: "wartungserinnerung" },
      { label: "Wartung buchen", value: "wartung" },
      { label: "Hauptuntersuchung", value: "hauptuntersuchung" },
      { label: "Zurück zur Übersicht", value: "hallo" },
    ],
  },

  garantie: {
    text: "**Garantien AutoPrestige** :\n\n**Neufahrzeuge :**\n- Herstellergarantie : **2 bis 5 Jahre** je nach Marke\n- Verlängerung möglich bis **7 Jahre / 150.000 km**\n\n**Gebrauchtfahrzeuge :**\n- **AutoPrestige-Garantie** : mindestens 12 Monate\n- Verlängerung **24 oder 36 Monate** verfügbar\n- Abdeckung : Motor, Getriebe, Lenkung, Fahrwerk, Elektronik\n\n**Unsere Versprechen :**\n- Ersatzfahrzeug während Reparatur\n- Pannenhilfe 24/7 inklusive\n- Keine Selbstbeteiligung für abgedeckte Teile\n\nIhre aktuelle Garantie läuft bis **15.01.2028**.",
    delay: 2000,
    quickReplies: [
      { label: "Garantie verlängern", value: "garantie" },
      { label: "Reklamation", value: "garantie" },
      { label: "Wartung", value: "wartung" },
      { label: "Zurück zur Übersicht", value: "hallo" },
    ],
  },

  ersatzteile: {
    text: "**Ersatzteile AutoPrestige** :\n\n**Verfügbarkeit :**\n- Original-Herstellerteile\n- Zertifizierte Gleichwertigteile\n- Zubehör und Ausrüstung\n\n**Schnellsuche :**\nTeilen Sie uns Ihr Fahrzeug + das gewünschte Teil mit.\n\n**Beispiele :**\n- Ölfilter BMW 3er (auf Lager)\n- Vorderbremsbeläge Mercedes GLC (verfügbar J+1)\n- Batterie Audi A4 (auf Lager)\n\n**Services :**\n- Lieferung ins Autohaus oder nach Hause\n- Montage in der Werkstatt (Vorzugspreis)\n- 2 Jahre Garantie auf alle Teile\n\nWelches Teil suchen Sie ?",
    delay: 2000,
    quickReplies: [
      { label: "Teil suchen", value: "ersatzteile" },
      { label: "Bestellen", value: "ersatzteile" },
      { label: "Werkstatttermin", value: "wartung" },
      { label: "Zurück zur Übersicht", value: "hallo" },
    ],
  },

  gebraucht: {
    text: "**Gebrauchtfahrzeuge AutoPrestige** :\n\nAlle unsere Fahrzeuge sind **150-Punkte-gepruft** :\n\n**Aktuelle Auswahl :**\n- **VW Tiguan GT** — 2023 — 28.000 km\n- **VW Golf 8 R-Line** — 2022 — 35.000 km\n- **Skoda Octavia** — 2024 — 12.000 km\n- **BMW X1 xDrive** — 2023 — 22.000 km\n- **Mercedes A-Klasse** — 2024 — 8.000 km\n\n**Vorteile Gebrauchtwagen AutoPrestige :**\n- Mindestens 12 Monate Garantie\n- Vollständige zertifizierte Fahrzeughistorie\n- Inzahlungnahme Ihres alten Fahrzeugs\n- Maßgeschneiderte Finanzierung\n\nInteressiert Sie ein Fahrzeug ?",
    delay: 2400,
    quickReplies: [
      { label: "VW Tiguan Probefahrt", value: "probefahrt" },
      { label: "Finanzierung", value: "finanzierung" },
      { label: "Inzahlungnahme", value: "inzahlungnahme" },
      { label: "Zurück zur Übersicht", value: "hallo" },
    ],
  },

  angebote: {
    text: "**Sonderangebote AutoPrestige** :\n\n**Frühling 2026 :**\n- **Rabatt** auf BMW 1er- und 3er-Modelle\n- **Leasingangebot** auf VW Tiguan\n- **Umweltbonus** : für Elektrofahrzeuge, je nach Förderung\n- **3 Jahre Inspektion gratis** beim Neuwagenkauf\n\n**Wochenend-Flash :**\n- Doppelte Inzahlungnahme (+10 % auf Schätzung)\n- Gratis-Reifensatz auf Gebraucht-SUVs\n\n**Gültig bis 30. April 2026.**\n\nJetzt profitieren !",
    delay: 2000,
    quickReplies: [
      { label: "BMW im Angebot", value: "fahrzeug" },
      { label: "Leasing simulieren", value: "finanzierung" },
      { label: "Umweltbonus", value: "fahrzeug" },
      { label: "Zurück zur Übersicht", value: "hallo" },
    ],
  },

  kfzversicherung: {
    text: "**KFZ-Versicherung — AutoPrestige-Partner** :\n\nWir arbeiten mit den besten Versicherern zusammen :\n\n**Ausgehandelte Angebote :**\n- **Vollkasko** (50 % Schadenfreiheitsrabatt)\n- **Teilkasko+**\n- **Jungfahrer**\n\n**In unseren Angeboten inklusive :**\n- Pannenhilfe 0 km 24/7\n- Ersatzfahrzeug\n- Scheibenbruch ohne Selbstbeteiligung\n- Rechtsschutz\n\n**Partner :** Allianz, HUK-Coburg, ADAC, Zürich\n\nKostenlose Simulation in **2 Minuten**.\nAngebot per WhatsApp gesendet.",
    delay: 2000,
    quickReplies: [
      { label: "Versicherung simulieren", value: "kfzversicherung" },
      { label: "Fahrzeugfinanzierung", value: "finanzierung" },
      { label: "Fahrzeuge", value: "fahrzeug" },
      { label: "Zurück zur Übersicht", value: "hallo" },
    ],
  },

  hauptuntersuchung: {
    text: "**Hauptuntersuchung (HU/TUV) — AutoPrestige** :\n\n**Unser anerkanntes Zentrum :**\n- Regelmaßige Hauptuntersuchung (HU)\n- Nachprüfung\n- Freiwillige Prüfung (vor Kauf/Verkauf)\n\n**Preise :**\n- HU standard : auf Anfrage\n- Nachprüfung : auf Anfrage\n- HU + Vorabcheck : auf Anfrage (empfohlen)\n\n**Nächste Termine :**\n- Donnerstag, 24. April — 8, 10, 14, 16 Uhr\n- Freitag, 25. April — 9, 11 Uhr\n\n**Ihr Fahrzeug :** HU fällig vor **15.09.2026**\n\n**Dauer :** ca. 45 Minuten\nFahrzeug noch am gleichen Tag abholbereit.",
    delay: 1800,
    quickReplies: [
      { label: "HU buchen", value: "wartung bestatigen" },
      { label: "HU-Erinnerung", value: "wartungserinnerung" },
      { label: "Wartung", value: "wartung" },
      { label: "Zurück zur Übersicht", value: "hallo" },
    ],
  },

  lieferung: {
    text: "**Lieferoptionen AutoPrestige** :\n\n**Im Autohaus :**\n- Persönliche Übergabe mit Ihrem Berater\n- Vollständige Fahrzeugvorstellung (1 Std)\n- Einweisung + Konfiguration\n- Kostenlos\n\n**Nach Hause :**\n- Lieferung per Tieflader\n- Radius 100 km : auf Anfrage\n- Radius 200 km : auf Anfrage\n- Deutschlandweit : **auf Anfrage**\n\n**Lieferzeiten :**\n- Lagerfahrzeug : **48 - 72 Stunden**\n- Werksbestellung : **3 bis 6 Monate** je nach Modell\n\nÜbergabe der Dokumente (Fahrzeugschein, Versicherung) am Liefertag.",
    delay: 2000,
    quickReplies: [
      { label: "Lieferung nach Hause", value: "lieferung" },
      { label: "Fahrzeuge im Bestand", value: "fahrzeug" },
      { label: "Finanzierung", value: "finanzierung" },
      { label: "Zurück zur Übersicht", value: "hallo" },
    ],
  },
};

const sectorKeywords: Record<string, string[]> = {
  hallo: ["hallo", "hi", "hey", "guten morgen", "guten tag", "guten abend", "servus", "moin"],
  fahrzeug: ["fahrzeug", "auto", "wagen", "modell", "limousine", "suv", "kleinwagen", "sportwagen", "elektro", "hybrid", "neu", "suchen"],
  probefahrt: ["probefahrt", "testen", "ausprobieren", "test drive", "fahren", "fahrt"],
  finanzierung: ["finanzierung", "kredit", "leasing", "rate", "monatlich", "zahlen", "darlehen", "zinsen"],
  inzahlungnahme: ["inzahlungnahme", "ankauf", "verkaufen", "schatzen", "schatzung", "argus", "eintauschen"],
  fahrzeugfoto: ["foto meines autos", "foto", "bild", "zustand", "kratzer", "karosserie", "schaden", "unfall"],
  wartung: ["wartung", "inspektion", "olwechsel", "reifen", "bremsen", "klimaanlage", "spurvermessung", "reparatur", "werkstatt", "mechaniker"],
  wartungserinnerung: ["erinnerung", "alert", "nachricht", "fallig", "nachste wartung"],
  garantie: ["garantie", "verlangerung", "abdeckung", "panne", "reklamation", "versicherung panne"],
  ersatzteile: ["ersatzteil", "ersatzteile", "filter", "batterie", "gluhbirne", "wischer", "zubehor"],
  gebraucht: ["gebrauchtwagen", "gebraucht", "occasion", "km", "kilometerstand"],
  angebote: ["aktionen", "angebot", "sonderangebot", "promo", "rabatt", "reduziert", "sale", "flash", "deal", "schnappchen"],
  kfzversicherung: ["versicherung", "versichern", "vollkasko", "teilkasko", "schadenfreiheit", "allianz", "huk"],
  hauptuntersuchung: ["meine hu", "hauptuntersuchung", "hu", "tuv", "dekra", "nachprufung", "inspection"],
  lieferung: ["lieferung", "liefern", "erhalten", "nach hause", "transport", "tieflader", "lieferfrist"],
};

const merged = mergeWithVocalisDE(sectorIntents, sectorKeywords);

export const automobileConfigDE: SimulatorConfig = {
  botName: "AutoPrestige IA",
  botAvatar: "AP",
  welcomeMessage:
    "Willkommen bei **AutoPrestige** ! Ich bin Ihr KI-Assistent.\n\nFahrzeugsuche, Probefahrt, Finanzierung, Inzahlungnahme, Wartung — ich kümmere mich um alles.\n\nWie kann ich Ihnen helfen ?",
  initialQuickReplies: [
    { label: "Fahrzeug suchen", value: "fahrzeug" },
    { label: "Probefahrt", value: "probefahrt" },
    { label: "Inzahlungnahme", value: "inzahlungnahme" },
    { label: "Finanzierung", value: "finanzierung" },
    { label: "Wartung", value: "wartung" },
    { label: "Angebote", value: "angebote" },
  ],
  intents: merged.intents,
  keywords: merged.keywords,
  fallback: createFallbackDE([
    { label: "Fahrzeuge", value: "fahrzeug" },
    { label: "Probefahrt", value: "probefahrt" },
    { label: "Finanzierung", value: "finanzierung" },
    { label: "Wartung", value: "wartung" },
  ]),
};

export default automobileConfigDE;
