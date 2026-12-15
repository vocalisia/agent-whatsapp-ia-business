import de from "./de";
import en from "./en";
import fr from "./fr";
import nl from "./nl";
import type { DemoLocale, SectorCopyMap } from "./types";

export const SECTOR_COPY: Record<DemoLocale, SectorCopyMap> = { fr, en, de, nl };

export const DEMO_LABELS: Record<DemoLocale, { tryThese: string; book: string; writeUs: string }> = {
  fr: { tryThese: "Essayez ces phrases", book: "Prendre RDV", writeUs: "Nous écrire sur WhatsApp" },
  en: { tryThese: "Try these messages", book: "Book a call", writeUs: "Message us on WhatsApp" },
  de: { tryThese: "Probieren Sie diese Nachrichten", book: "Termin buchen", writeUs: "Schreiben Sie uns auf WhatsApp" },
  nl: { tryThese: "Probeer deze berichten", book: "Afspraak maken", writeUs: "Stuur ons een WhatsApp" },
};

export function toDemoLocale(locale: string): DemoLocale {
  return locale in SECTOR_COPY ? (locale as DemoLocale) : "fr";
}
