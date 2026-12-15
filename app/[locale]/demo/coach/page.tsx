import type { Metadata } from "next";
import SectorDemo from "@/components/demo/SectorDemo";
import configFr from "@/components/demo/configs/coach";
import configEn from "@/components/demo/configs/coach-en";
import configDe from "@/components/demo/configs/coach-de";
import configNl from "@/components/demo/configs/coach-nl";
import { buildAlternates } from "@/lib/seo";
import { Calendar, Sparkles, ClipboardCheck, BookOpen, Star, Mic } from "lucide-react";

const pageMeta: Record<string, { title: string; description: string }> = {
  fr: {
    title: "Demo Coaching | Agent IA WhatsApp pour coachs et formateurs",
    description:
      "Testez notre agent IA WhatsApp spécialisé coaching. Prise de RDV automatique, séance découverte, suivi inter-séances, envoi de ressources et analyse vocale.",
  },
  en: {
    title: "Coaching Demo | WhatsApp AI Agent for coaches and trainers",
    description:
      "Try our coaching-specialized WhatsApp AI agent. Auto booking, discovery sessions, inter-session follow-up, resource delivery and voice analysis.",
  },
  de: {
    title: "Coaching Demo | WhatsApp KI-Agent für Coaches und Trainer",
    description:
      "Testen Sie unseren auf Coaching spezialisierten WhatsApp KI-Agenten. Automatische Terminbuchung, Probesitzung, Nachverfolgung und Sprachanalyse.",
  },
  nl: {
    title: "Coaching Demo | WhatsApp AI-agent voor coaches en trainers",
    description:
      "Probeer onze op coaching gespecialiseerde WhatsApp AI-agent. Automatische boekingen, kennismakingssessies, opvolging en spraakanalyse.",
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
    alternates: buildAlternates(locale, "/demo/coach"),
  };
}

export default async function CoachDemoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <SectorDemo
      sector="coach"
      locale={locale}
      badgeIcon={<div className="w-2 h-2 bg-wa rounded-full animate-pulse" />}
      featureIcons={[Calendar, Sparkles, ClipboardCheck, BookOpen, Star, Mic]}
      configs={{ fr: configFr, en: configEn, de: configDe, nl: configNl }}
    />
  );
}
