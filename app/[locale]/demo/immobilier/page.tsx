import type { Metadata } from "next";
import SectorDemo from "@/components/demo/SectorDemo";
import configFr from "@/components/demo/configs/immobilier";
import configEn from "@/components/demo/configs/immobilier-en";
import configDe from "@/components/demo/configs/immobilier-de";
import configNl from "@/components/demo/configs/immobilier-nl";
import { buildAlternates } from "@/lib/seo";
import { Home, Camera, TrendingUp, Calendar, Calculator, FileSearch } from "lucide-react";

const pageMeta: Record<string, { title: string; description: string }> = {
  fr: {
    title: "Agent IA WhatsApp Immobilier | Demo interactive ImmoPrestige",
    description:
      "Testez notre agent IA WhatsApp pour agences immobilières. Recherche de biens, estimation IA, prise de visite automatique, simulation crédit, suivi transaction.",
  },
  en: {
    title: "Real Estate WhatsApp AI Agent | Interactive Demo",
    description:
      "Try our WhatsApp AI agent for real estate agencies. Property search, AI valuation, automatic visit booking, mortgage simulation, transaction tracking.",
  },
  de: {
    title: "Immobilien WhatsApp KI-Agent | Interaktive Demo",
    description:
      "Testen Sie unseren WhatsApp KI-Agenten für Immobilienagenturen. Immobiliensuche, KI-Bewertung, automatische Besichtigung, Kreditrechner, Transaktionsverfolgung.",
  },
  nl: {
    title: "Vastgoed WhatsApp AI-agent | Interactieve demo",
    description:
      "Test onze WhatsApp AI-agent voor makelaars. Woningzoeker, AI-taxatie, automatische bezichtiging, hypotheeksimulatie, transactiebeheer.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = pageMeta[locale] ?? pageMeta.fr;
  return {
    title: meta.title,
    description: meta.description,
    alternates: buildAlternates(locale, "/demo/immobilier"),
  };
}

export default async function ImmobilierDemoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <SectorDemo
      sector="immobilier"
      locale={locale}
      badgeIcon={<Home size={14} />}
      featureIcons={[Home, Camera, TrendingUp, Calendar, Calculator, FileSearch]}
      configs={{ fr: configFr, en: configEn, de: configDe, nl: configNl }}
    />
  );
}
