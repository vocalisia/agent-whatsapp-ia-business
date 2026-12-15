export type DemoLocale = "fr" | "en" | "de" | "nl";

export type DemoSector =
  | "assurance"
  | "automobile"
  | "coach"
  | "ecommerce"
  | "fitness"
  | "hotel"
  | "immobilier"
  | "juridique"
  | "medical"
  | "restaurant";

export interface SectorCopy {
  badge: string;
  titleStart: string;
  titleHighlight: string;
  intro: string;
  phrases: string[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  featuresLabel: string;
  featuresTitle: string;
  featuresHighlight: string;
  featuresText: string;
  caps: { title: string; desc: string }[];
  finalTitle: string;
  finalText: string;
}

export type SectorCopyMap = Record<DemoSector, SectorCopy>;
