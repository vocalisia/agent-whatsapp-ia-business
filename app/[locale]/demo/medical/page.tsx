import type { Metadata } from "next";
import SectorDemo from "@/components/demo/SectorDemo";
import configFr from "@/components/demo/configs/medical";
import configEn from "@/components/demo/configs/medical-en";
import configDe from "@/components/demo/configs/medical-de";
import configNl from "@/components/demo/configs/medical-nl";
import { buildAlternates } from "@/lib/seo";
import { Calendar, Bell, FileText, Video, Pill, AlertTriangle, Stethoscope } from "lucide-react";

const pageMeta: Record<string, { title: string; description: string }> = {
  fr: {
    title: "Agent IA WhatsApp pour Cabinets Médicaux | Demo Interactive MediAssist",
    description:
      "Testez notre agent IA WhatsApp spécialisé médical : prise de RDV automatique, rappels patients, renouvellement ordonnance, téléconsultation, suivi traitement et triage urgences.",
  },
  en: {
    title: "WhatsApp AI Agent for Medical Practices | Interactive Demo MediAssist",
    description:
      "Try our medical-specialized WhatsApp AI agent: automated appointment booking, patient reminders, prescription renewal, teleconsultation, treatment follow-up and emergency triage.",
  },
  de: {
    title: "WhatsApp KI-Agent für Arztpraxen | Interaktive Demo MediAssist",
    description:
      "Testen Sie unseren medizinischen WhatsApp KI-Agenten: automatische Terminbuchung, Patientenerinnerungen, Rezepterneuerung, Telemedizin und Notfall-Triage.",
  },
  nl: {
    title: "WhatsApp AI-agent voor Medische Praktijken | Interactieve Demo MediAssist",
    description:
      "Probeer onze medische WhatsApp AI-agent: automatische afspraakplanning, patientherinneringen, receptverlenging, teleconsultatie en spoedtriage.",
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
    alternates: buildAlternates(locale, "/demo/medical"),
  };
}

export default async function MedicalDemoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <SectorDemo
      sector="medical"
      locale={locale}
      badgeIcon={<Stethoscope size={14} />}
      featureIcons={[Calendar, Bell, FileText, Video, Pill, AlertTriangle]}
      configs={{ fr: configFr, en: configEn, de: configDe, nl: configNl }}
    />
  );
}
