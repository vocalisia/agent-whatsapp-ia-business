import type { Metadata } from "next";
import SectorDemo from "@/components/demo/SectorDemo";
import configFr from "@/components/demo/configs/juridique";
import configEn from "@/components/demo/configs/juridique-en";
import configDe from "@/components/demo/configs/juridique-de";
import configNl from "@/components/demo/configs/juridique-nl";
import { buildAlternates } from "@/lib/seo";
import { Scale, Briefcase, FileSearch, FileText, Calculator, AlertTriangle } from "lucide-react";

const pageMeta: Record<string, { title: string; description: string }> = {
  fr: {
    title: "Agent IA WhatsApp Juridique | Demo interactive JurisAssist",
    description:
      "Testez notre agent IA WhatsApp pour cabinets d'avocats. Prise de RDV, analyse documents, suivi dossier, estimation honoraires, urgences juridiques.",
  },
  en: {
    title: "Legal WhatsApp AI Agent | Interactive Demo",
    description:
      "Try our WhatsApp AI agent for law firms. Appointment booking, document analysis, case tracking, fee estimation, legal emergencies.",
  },
  de: {
    title: "Juristischer WhatsApp KI-Agent | Interaktive Demo",
    description:
      "Testen Sie unseren WhatsApp KI-Agenten für Anwaltskanzleien. Terminbuchung, Dokumentenanalyse, Fallverfolgung, Honorarschätzung.",
  },
  nl: {
    title: "Juridische WhatsApp AI-agent | Interactieve demo",
    description:
      "Test onze WhatsApp AI-agent voor advocatenkantoren. Afspraken, documentanalyse, dossierbeheer, honorariumschatting.",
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
    alternates: buildAlternates(locale, "/demo/juridique"),
  };
}

export default async function JuridiqueDemoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <SectorDemo
      sector="juridique"
      locale={locale}
      badgeIcon={<Scale size={14} />}
      featureIcons={[Scale, Briefcase, FileSearch, FileText, Calculator, AlertTriangle]}
      configs={{ fr: configFr, en: configEn, de: configDe, nl: configNl }}
    />
  );
}
