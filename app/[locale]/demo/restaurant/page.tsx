import type { Metadata } from "next";
import SectorDemo from "@/components/demo/SectorDemo";
import configFr from "@/components/demo/configs/restaurant";
import configEn from "@/components/demo/configs/restaurant-en";
import configDe from "@/components/demo/configs/restaurant-de";
import configNl from "@/components/demo/configs/restaurant-nl";
import { buildAlternates } from "@/lib/seo";
import { Calendar, BookOpen, AlertTriangle, ShoppingBag, PartyPopper, Star, UtensilsCrossed } from "lucide-react";

const pageMeta: Record<string, { title: string; description: string }> = {
  fr: {
    title: "Agent IA WhatsApp Restaurant | Demo interactive Le Gourmet IA",
    description:
      "Testez notre agent IA WhatsApp pour restaurants et traiteurs. Réservation automatique, menu du jour, commande à emporter, allergènes, carte des vins, événements privés.",
  },
  en: {
    title: "Restaurant WhatsApp AI Agent | Interactive Demo",
    description:
      "Try our WhatsApp AI agent for restaurants. Automatic booking, daily menu, takeaway orders, allergen info, wine list, private events.",
  },
  de: {
    title: "Restaurant WhatsApp KI-Agent | Interaktive Demo",
    description:
      "Testen Sie unseren WhatsApp KI-Agenten für Restaurants. Automatische Reservierung, Tagesmenü, Bestellung, Allergene, Weinkarte, private Events.",
  },
  nl: {
    title: "Restaurant WhatsApp AI-agent | Interactieve demo",
    description:
      "Test onze WhatsApp AI-agent voor restaurants. Automatische reservering, dagmenu, afhaalbestelling, allergenen, wijnkaart, prive-evenementen.",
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
    alternates: buildAlternates(locale, "/demo/restaurant"),
  };
}

export default async function RestaurantDemoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <SectorDemo
      sector="restaurant"
      locale={locale}
      badgeIcon={<UtensilsCrossed size={14} />}
      featureIcons={[Calendar, BookOpen, AlertTriangle, ShoppingBag, PartyPopper, Star]}
      configs={{ fr: configFr, en: configEn, de: configDe, nl: configNl }}
    />
  );
}
