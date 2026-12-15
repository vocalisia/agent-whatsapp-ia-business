import type { Metadata } from "next";
import SectorDemo from "@/components/demo/SectorDemo";
import configFr from "@/components/demo/configs/hotel";
import configEn from "@/components/demo/configs/hotel-en";
import configDe from "@/components/demo/configs/hotel-de";
import configNl from "@/components/demo/configs/hotel-nl";
import { buildAlternates } from "@/lib/seo";
import { Calendar, Clock, Sparkles, UtensilsCrossed, Headphones, Users, Hotel } from "lucide-react";

const pageMeta: Record<string, { title: string; description: string }> = {
  fr: {
    title: "Agent IA WhatsApp Hôtel | Demo interactive HotelLux",
    description:
      "Testez notre agent IA WhatsApp pour hôtels et résidences. Réservation instantanée, check-in auto, spa, restaurant, conciergerie IA, groupes et événements.",
  },
  en: {
    title: "Hotel WhatsApp AI Agent | Interactive Demo",
    description:
      "Try our WhatsApp AI agent for hotels and resorts. Instant booking, auto check-in, spa, restaurant, AI concierge, groups and events.",
  },
  de: {
    title: "Hotel WhatsApp KI-Agent | Interaktive Demo",
    description:
      "Testen Sie unseren WhatsApp KI-Agenten für Hotels und Resorts. Sofortbuchung, Auto-Check-in, Spa, Restaurant, KI-Concierge.",
  },
  nl: {
    title: "Hotel WhatsApp AI-agent | Interactieve demo",
    description:
      "Test onze WhatsApp AI-agent voor hotels en resorts. Directe boeking, auto check-in, spa, restaurant, AI-concierge.",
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
    alternates: buildAlternates(locale, "/demo/hotel"),
  };
}

export default async function HotelDemoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <SectorDemo
      sector="hotel"
      locale={locale}
      badgeIcon={<Hotel size={14} />}
      featureIcons={[Calendar, Clock, Sparkles, UtensilsCrossed, Headphones, Users]}
      configs={{ fr: configFr, en: configEn, de: configDe, nl: configNl }}
    />
  );
}
