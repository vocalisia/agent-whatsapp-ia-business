import type { Metadata } from "next";
import SectorDemo from "@/components/demo/SectorDemo";
import configFr from "@/components/demo/configs/fitness";
import configEn from "@/components/demo/configs/fitness-en";
import configDe from "@/components/demo/configs/fitness-de";
import configNl from "@/components/demo/configs/fitness-nl";
import { buildAlternates } from "@/lib/seo";
import { Dumbbell, Calendar, User, TrendingUp, Apple, Users } from "lucide-react";

const pageMeta: Record<string, { title: string; description: string }> = {
  fr: {
    title: "Demo Fitness | Agent IA WhatsApp pour salles de sport",
    description:
      "Testez notre agent IA WhatsApp specialise fitness. Inscription automatique, planning cours, coaching personnel, suivi progression IA et nutrition.",
  },
  en: {
    title: "Fitness Demo | WhatsApp AI Agent for gyms & fitness centers",
    description:
      "Try our fitness WhatsApp AI agent. Auto sign-up, class scheduling, personal coaching, AI progress tracking and nutrition plans.",
  },
  de: {
    title: "Fitness Demo | WhatsApp KI-Agent für Fitnessstudios",
    description:
      "Testen Sie unseren Fitness WhatsApp KI-Agenten. Automatische Anmeldung, Kursplanung, Personal Coaching, KI-Fortschrittsverfolgung und Ernährung.",
  },
  nl: {
    title: "Fitness Demo | WhatsApp AI-agent voor sportscholen",
    description:
      "Test onze fitness WhatsApp AI-agent. Automatische inschrijving, lesrooster, personal coaching, AI voortgangsanalyse en voedingsplannen.",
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
    alternates: buildAlternates(locale, "/demo/fitness"),
  };
}

export default async function FitnessDemoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <SectorDemo
      sector="fitness"
      locale={locale}
      badgeIcon={<Dumbbell size={14} />}
      featureIcons={[Dumbbell, Calendar, User, TrendingUp, Apple, Users]}
      configs={{ fr: configFr, en: configEn, de: configDe, nl: configNl }}
    />
  );
}
