// Blog slug consolidation (generated 2026-10-06).
//
// DUPLICATES: the same article was published twice per locale (one French slug,
// one localized slug) with an identical H1. The unprotected twin (no click, and
// fewer than 50 impressions at position <= 20) is 301-redirected to the kept URL.
// RECOVERIES: former slugs that now return 404 but still receive impressions are
// redirected to the closest live equivalent (same locale when one exists).

export type BlogRedirect = {
  locale: "fr" | "en" | "de" | "nl";
  from: string;
  toLocale: "fr" | "en" | "de" | "nl";
  to: string;
};

export const BLOG_SLUG_REDIRECTS: readonly BlogRedirect[] = [
  // --- duplicate twins -> kept URL
  { locale: "en", from: "agent-ia-whatsapp-suisse-romande-geneve", toLocale: "en", to: "whatsapp-ai-agent-switzerland-geneva" }, // duplicate translation of the same article
  { locale: "en", from: "chatbot-whatsapp-entreprise-automatisation", toLocale: "en", to: "whatsapp-chatbot-business-automation" }, // duplicate translation of the same article
  { locale: "en", from: "chatgpt-vs-agent-ia-whatsapp-business", toLocale: "en", to: "chatgpt-vs-whatsapp-ai-agent-business" }, // duplicate translation of the same article
  { locale: "en", from: "whatsapp-cloud-api-vs-agent-ia", toLocale: "en", to: "whatsapp-cloud-api-vs-ai-agent" }, // duplicate translation of the same article
  { locale: "en", from: "agent-ia-whatsapp-assurance-courtier", toLocale: "en", to: "whatsapp-ai-agent-insurance-broker" }, // duplicate translation of the same article
  { locale: "en", from: "agent-ia-whatsapp-b2b-prospection", toLocale: "en", to: "whatsapp-ai-agent-b2b-prospecting" }, // duplicate translation of the same article
  { locale: "en", from: "agent-ia-whatsapp-coaching-formation", toLocale: "en", to: "whatsapp-ai-agent-coaching-training" }, // duplicate translation of the same article
  { locale: "en", from: "automate-whatsapp-replies-no-code", toLocale: "en", to: "automatiser-reponses-whatsapp-sans-code" }, // duplicate translation of the same article
  { locale: "de", from: "agent-ia-whatsapp-assurance-courtier", toLocale: "de", to: "whatsapp-ki-agent-versicherungsmakler" }, // duplicate translation of the same article
  { locale: "de", from: "agent-ia-whatsapp-b2b-prospection", toLocale: "de", to: "whatsapp-ki-agent-b2b-akquise" }, // duplicate translation of the same article
  { locale: "de", from: "agent-ia-whatsapp-business", toLocale: "de", to: "whatsapp-ki-agent-business" }, // duplicate translation of the same article
  { locale: "de", from: "agent-ia-whatsapp-coaching-formation", toLocale: "de", to: "whatsapp-ki-agent-coaching-training" }, // duplicate translation of the same article
  { locale: "de", from: "agent-ia-whatsapp-restaurant-commerce-local", toLocale: "de", to: "whatsapp-ki-agent-restaurant-lokales-geschaeft" }, // duplicate translation of the same article
  { locale: "de", from: "automatiser-reponses-whatsapp-sans-code", toLocale: "de", to: "whatsapp-antworten-automatisieren-ohne-code" }, // duplicate translation of the same article
  { locale: "de", from: "chatbot-whatsapp-entreprise-automatisation", toLocale: "de", to: "whatsapp-chatbot-unternehmen-automatisierung" }, // duplicate translation of the same article
  { locale: "de", from: "chatgpt-vs-agent-ia-whatsapp-business", toLocale: "de", to: "chatgpt-vs-whatsapp-ki-agent-business" }, // duplicate translation of the same article
  { locale: "de", from: "whatsapp-cloud-api-vs-agent-ia", toLocale: "de", to: "whatsapp-cloud-api-vs-ki-agent" }, // duplicate translation of the same article
  { locale: "de", from: "whatsapp-marketing-ia-campagnes-automatisees", toLocale: "de", to: "whatsapp-marketing-ki-automatisierte-kampagnen" }, // duplicate translation of the same article
  { locale: "nl", from: "agent-ia-whatsapp-assurance-courtier", toLocale: "nl", to: "whatsapp-ai-agent-verzekeringsmakelaar" }, // duplicate translation of the same article
  { locale: "nl", from: "agent-ia-whatsapp-b2b-prospection", toLocale: "nl", to: "whatsapp-ai-agent-b2b-prospectie" }, // duplicate translation of the same article
  { locale: "nl", from: "agent-ia-whatsapp-business", toLocale: "nl", to: "whatsapp-ai-agent-bedrijf" }, // duplicate translation of the same article
  { locale: "nl", from: "agent-ia-whatsapp-restaurant-commerce-local", toLocale: "nl", to: "whatsapp-ai-agent-restaurant-lokaal-bedrijf" }, // duplicate translation of the same article
  { locale: "nl", from: "automatiser-reponses-whatsapp-sans-code", toLocale: "nl", to: "whatsapp-antwoorden-automatiseren-zonder-code" }, // duplicate translation of the same article
  { locale: "nl", from: "chatbot-whatsapp-entreprise-automatisation", toLocale: "nl", to: "whatsapp-chatbot-bedrijf-automatisering" }, // duplicate translation of the same article
  { locale: "nl", from: "chatgpt-vs-agent-ia-whatsapp-business", toLocale: "nl", to: "chatgpt-vs-whatsapp-ai-agent-zakelijk" }, // duplicate translation of the same article
  { locale: "nl", from: "integrer-agent-ia-whatsapp-shopify", toLocale: "nl", to: "whatsapp-ai-agent-shopify-integreren" }, // duplicate translation of the same article
  { locale: "nl", from: "meilleurs-agents-ia-whatsapp-comparatif-2026", toLocale: "nl", to: "beste-whatsapp-ai-agenten-vergelijking-2026" }, // duplicate translation of the same article
  { locale: "nl", from: "whatsapp-cloud-api-vs-agent-ia", toLocale: "nl", to: "whatsapp-cloud-api-vs-ai-agent" }, // duplicate translation of the same article
  { locale: "nl", from: "whatsapp-marketing-ia-campagnes-automatisees", toLocale: "nl", to: "whatsapp-marketing-ai-geautomatiseerde-campagnes" }, // duplicate translation of the same article
  // --- 404 with impressions -> same-intent live article
  { locale: "de", from: "automate-whatsapp-replies-no-code", toLocale: "de", to: "whatsapp-antworten-automatisieren-ohne-code" },
  { locale: "nl", from: "automate-whatsapp-replies-no-code", toLocale: "nl", to: "whatsapp-antwoorden-automatiseren-zonder-code" },
  { locale: "fr", from: "automate-whatsapp-replies-no-code", toLocale: "fr", to: "automatiser-reponses-whatsapp-sans-code" }, // EN slug published under /fr, 404 with impressions
  // --- 2026-12-10: crawled but not indexed, merged into the strongest page
  { locale: "fr", from: "agent-vocal-ia-crm-rdv", toLocale: "fr", to: "agent-vocal-ia-vocalis-whatsapp" }, // voice-agent template series, 90% identical text
  { locale: "fr", from: "agent-vocal-ia-ecommerce-sav", toLocale: "fr", to: "agent-vocal-ia-vocalis-whatsapp" }, // voice-agent template series, 90% identical text
  { locale: "fr", from: "agent-vocal-ia-immobilier-qualification", toLocale: "fr", to: "agent-vocal-ia-vocalis-whatsapp" }, // voice-agent template series, 90% identical text
  { locale: "fr", from: "agent-vocal-pme-standard-virtuel", toLocale: "fr", to: "agent-vocal-ia-vocalis-whatsapp" }, // voice-agent template series, 90% identical text
  { locale: "fr", from: "chatbot-vocal-ia-base-connaissance", toLocale: "fr", to: "agent-vocal-ia-vocalis-whatsapp" }, // voice-agent template series, 90% identical text
  { locale: "fr", from: "solution-agent-vocal-ia-choisir", toLocale: "fr", to: "agent-vocal-ia-vocalis-whatsapp" }, // voice-agent template series, 90% identical text
  { locale: "fr", from: "solution-agent-vocal-ia-integration", toLocale: "fr", to: "agent-vocal-ia-vocalis-whatsapp" }, // voice-agent template series, 90% identical text
  { locale: "fr", from: "voice-agent-ia-definition-usages", toLocale: "fr", to: "agent-vocal-ia-vocalis-whatsapp" }, // voice-agent template series, 90% identical text
  { locale: "fr", from: "voice-agent-ia-qualite-kpi", toLocale: "fr", to: "agent-vocal-ia-vocalis-whatsapp" }, // voice-agent template series, 90% identical text
  { locale: "fr", from: "whatsapp-b2b-prospection-automatisation", toLocale: "fr", to: "agent-ia-whatsapp-b2b-prospection" }, // same intent, kept URL is indexed
  { locale: "de", from: "beste-whatsapp-ki-agenten-vergleich-2026", toLocale: "de", to: "meilleurs-agents-ia-whatsapp-comparatif-2026" }, // same intent, kept URL is indexed
];

const redirectedKeys = new Set(BLOG_SLUG_REDIRECTS.map((r) => `${r.locale}/${r.from}`));

export function isRedirectedBlogSlug(slug: string, locale: string): boolean {
  return redirectedKeys.has(`${locale}/${slug}`);
}
