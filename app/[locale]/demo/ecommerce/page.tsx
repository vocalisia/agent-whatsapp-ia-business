import type { Metadata } from "next";
import SectorDemo from "@/components/demo/SectorDemo";
import configFr from "@/components/demo/configs/ecommerce";
import configEn from "@/components/demo/configs/ecommerce-en";
import configDe from "@/components/demo/configs/ecommerce-de";
import configNl from "@/components/demo/configs/ecommerce-nl";
import { buildAlternates } from "@/lib/seo";
import { Package, RotateCcw, Ruler, ShoppingCart, Headphones, Camera } from "lucide-react";

const pageMeta: Record<string, { title: string; description: string }> = {
  fr: {
    title: "Demo E-Commerce | Agent IA WhatsApp pour boutique en ligne",
    description:
      "Testez notre agent IA WhatsApp specialise e-commerce. Suivi commande, retours automatises, guide tailles, recuperation panier abandonne et SAV 24/7.",
  },
  en: {
    title: "E-Commerce Demo | WhatsApp AI Agent for online stores",
    description:
      "Try our e-commerce WhatsApp AI agent. Order tracking, automated returns, size guide, abandoned cart recovery and 24/7 customer support.",
  },
  de: {
    title: "E-Commerce Demo | WhatsApp KI-Agent für Online-Shops",
    description:
      "Testen Sie unseren E-Commerce WhatsApp KI-Agenten. Bestellverfolgung, automatisierte Retouren, Größenberatung, Warenkorbrettung und 24/7 Kundenservice.",
  },
  nl: {
    title: "E-Commerce Demo | WhatsApp AI-agent voor webshops",
    description:
      "Test onze e-commerce WhatsApp AI-agent. Ordertracering, geautomatiseerde retouren, maatgids, verlaten winkelwagen herstel en 24/7 klantenservice.",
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
    alternates: buildAlternates(locale, "/demo/ecommerce"),
  };
}

export default async function EcommerceDemoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <SectorDemo
      sector="ecommerce"
      locale={locale}
      badgeIcon={<ShoppingCart size={14} />}
      featureIcons={[Package, RotateCcw, Ruler, ShoppingCart, Headphones, Camera]}
      configs={{ fr: configFr, en: configEn, de: configDe, nl: configNl }}
    />
  );
}
