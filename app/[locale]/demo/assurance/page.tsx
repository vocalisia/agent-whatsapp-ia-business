import type { Metadata } from "next";
import SectorDemo from "@/components/demo/SectorDemo";
import configFr from "@/components/demo/configs/assurance";
import configEn from "@/components/demo/configs/assurance-en";
import configDe from "@/components/demo/configs/assurance-de";
import configNl from "@/components/demo/configs/assurance-nl";
import { buildAlternates } from "@/lib/seo";
import { FileText, Camera, Search, Calculator, Car, Phone, Shield } from "lucide-react";

const pageMeta: Record<string, { title: string; description: string }> = {
  fr: {
    title: "Agent IA WhatsApp pour Assurances | Demo Interactive AssurPlus",
    description:
      "Testez notre agent IA WhatsApp spécialisé assurance : déclaration sinistre, analyse photo dégâts, suivi dossier, devis instantané, attestations et assistance 24/7.",
  },
  en: {
    title: "WhatsApp AI Agent for Insurance | Interactive Demo AssurPlus",
    description:
      "Try our insurance-specialized WhatsApp AI agent: claim filing, damage photo analysis, case tracking, instant quotes, certificates and 24/7 assistance.",
  },
  de: {
    title: "WhatsApp KI-Agent für Versicherungen | Interaktive Demo AssurPlus",
    description:
      "Testen Sie unseren versicherungsspezialisierten WhatsApp KI-Agenten: Schadenmeldung, Fotoanalyse, Fallverfolgung, Sofortangebote und 24/7-Assistance.",
  },
  nl: {
    title: "WhatsApp AI-agent voor Verzekeringen | Interactieve Demo AssurPlus",
    description:
      "Probeer onze verzekeringsspecifieke WhatsApp AI-agent: schademelding, fotoanalyse, dossierbeheer, directe offertes en 24/7 hulpverlening.",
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
    alternates: buildAlternates(locale, "/demo/assurance"),
  };
}

export default async function AssuranceDemoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <SectorDemo
      sector="assurance"
      locale={locale}
      badgeIcon={<Shield size={14} />}
      featureIcons={[FileText, Camera, Search, Calculator, Car, Phone]}
      configs={{ fr: configFr, en: configEn, de: configDe, nl: configNl }}
    />
  );
}
