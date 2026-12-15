import type { Metadata } from "next";
import SectorDemo from "@/components/demo/SectorDemo";
import configFr from "@/components/demo/configs/automobile";
import configEn from "@/components/demo/configs/automobile-en";
import configDe from "@/components/demo/configs/automobile-de";
import configNl from "@/components/demo/configs/automobile-nl";
import { buildAlternates } from "@/lib/seo";
import { Car, Calendar, TrendingDown, Calculator, Wrench, Camera } from "lucide-react";

const pageMeta: Record<string, { title: string; description: string }> = {
  fr: {
    title: "Demo Automobile | Agent IA WhatsApp pour concessions auto",
    description:
      "Testez notre agent IA WhatsApp spécialisé automobile. Recherche véhicule, essai routier, estimation reprise, financement IA et entretien planifié.",
  },
  en: {
    title: "Automobile Demo | WhatsApp AI Agent for car dealerships",
    description:
      "Try our automotive WhatsApp AI agent. Vehicle search, test drive booking, trade-in estimate, AI financing and scheduled maintenance.",
  },
  de: {
    title: "Automobil Demo | WhatsApp KI-Agent für Autohäuser",
    description:
      "Testen Sie unseren Automobil WhatsApp KI-Agenten. Fahrzeugsuche, Probefahrt, Inzahlungnahme, KI-Finanzierung und Wartungsplanung.",
  },
  nl: {
    title: "Automobiel Demo | WhatsApp AI-agent voor autodealers",
    description:
      "Test onze automobiel WhatsApp AI-agent. Voertuig zoeken, proefrit, inruil, AI-financiering en gepland onderhoud.",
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
    alternates: buildAlternates(locale, "/demo/automobile"),
  };
}

export default async function AutomobileDemoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <SectorDemo
      sector="automobile"
      locale={locale}
      badgeIcon={<Car size={14} />}
      featureIcons={[Car, Calendar, TrendingDown, Calculator, Wrench, Camera]}
      configs={{ fr: configFr, en: configEn, de: configDe, nl: configNl }}
    />
  );
}
