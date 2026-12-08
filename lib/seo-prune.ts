// SEO pruning lists (generated 2026-10-06 from the GSC 90d snapshot + page audit).
//
// Rule applied: a URL is PROTECTED (never listed here) when it has >= 1 click,
// or >= 50 impressions at an average position <= 20. Everything below is a thin
// or near-duplicate templated page that is NOT protected. These pages stay
// reachable and keep passing link equity ("noindex, follow") but are removed
// from the sitemap and from hreflang clusters.
//
// Never listed: home, pillar slugs (see pillarBlogSlugs in app/sitemap.ts),
// service pages, contact, legal/policy pages, /tarifs.

export type SeoLocale = "fr" | "en" | "de" | "nl";

/**
 * Blog posts. FR: 105 unprotected members of 6 templated clusters whose body
 * overlaps 70-88% (5-gram Jaccard) with sibling posts. DE: 1 post under 250 words.
 */
const BLOG_NOINDEX: Record<SeoLocale, readonly string[]> = {
  fr: [
    "agent-ia-whatsapp-analyse-conversations",
    "agent-ia-whatsapp-brief-equipe",
    "agent-ia-whatsapp-compte-rendu-commercial",
    "agent-ia-whatsapp-controle-reponses",
    "agent-ia-whatsapp-documents-manquants",
    "agent-ia-whatsapp-donnees-crm",
    "agent-ia-whatsapp-evaluation-qualite",
    "agent-ia-whatsapp-gestion-urgence",
    "agent-ia-whatsapp-memoire-conversationnelle",
    "agent-ia-whatsapp-onboarding-client",
    "agent-ia-whatsapp-personnalisation-marque",
    "agent-ia-whatsapp-planning-interventions",
    "agent-ia-whatsapp-preparation-rendez-vous",
    "agent-ia-whatsapp-qualification-projet",
    "agent-ia-whatsapp-renouvellement-client",
    "agent-ia-whatsapp-satisfaction-client",
    "agent-ia-whatsapp-suivi-intervention",
    "agent-ia-whatsapp-tests-recette",
    "automation-whatsapp-lead-nurturing",
    "automation-whatsapp-qualification-rh",
    "automation-whatsapp-rendez-vous-relance",
    "bsp-whatsapp-conformite-donnees",
    "bsp-whatsapp-portabilite-numero",
    "bsp-whatsapp-sla-support-europe",
    "bsp-whatsapp-support-templates",
    "chatbot-whatsapp-escalade-humaine-2026",
    "chatbot-whatsapp-faq-produit",
    "chatbot-whatsapp-guide-entreprise-2026",
    "chatbot-whatsapp-handoff-humain",
    "chatbot-whatsapp-pme-2026",
    "chatbot-whatsapp-qualification-sav",
    "chatbot-whatsapp-rdv-leads",
    "chatbot-whatsapp-service-client-2026",
    "chatbot-whatsapp-support-technique",
    "no-code-whatsapp-chatbot-guide-2026",
    "no-code-whatsapp-chatbot-limites-agent-ia",
    "no-code-whatsapp-chatbot-pme",
    "no-code-whatsapp-chatbot-vers-agent-ia",
    "no-code-whatsapp-chatbot-workflows-n8n",
    "service-client-whatsapp-apres-vente-garantie",
    "service-client-whatsapp-messages-vocaux",
    "service-client-whatsapp-multilingue",
    "service-client-whatsapp-retail-magasin",
    "service-client-whatsapp-sla-routage",
    "team-inbox-whatsapp-routage-equipe",
    "team-inbox-whatsapp-supervision-ia",
    "twilio-whatsapp-migration-sans-surprise",
    "whatsapp-ai-agent-architecture",
    "whatsapp-ai-agent-architecture-crm-2026",
    "whatsapp-ai-agent-qualification-leads",
    "whatsapp-ai-agent-supervision-qualite-2026",
    "whatsapp-ai-agent-vs-assistant",
    "whatsapp-ai-assistant-crm-multilingue",
    "whatsapp-ai-assistant-support-client-2026",
    "whatsapp-business-api-crm-conformite-2026",
    "whatsapp-business-api-erreurs-webhook-2026",
    "whatsapp-business-api-guide-entreprise-2026",
    "whatsapp-business-api-opt-in-crm",
    "whatsapp-business-api-qualite-messaging",
    "whatsapp-business-api-setup-checklist",
    "whatsapp-business-api-templates-validation",
    "whatsapp-business-api-webhooks-templates-2026",
    "whatsapp-business-questions-marche-2026",
    "whatsapp-business-solution-provider-europe-2026",
    "whatsapp-business-solution-provider-guide-2026",
    "whatsapp-business-solution-provider-migration-2026",
    "whatsapp-business-veille-concurrentielle-2026",
    "whatsapp-crm-attribution-conversations",
    "whatsapp-crm-hubspot-pipedrive",
    "whatsapp-crm-rdv-commercial",
    "whatsapp-crm-score-lead",
    "whatsapp-crm-synchronisation-fiches",
    "whatsapp-marketing-automation-mesure-qualite",
    "whatsapp-marketing-automation-opt-in-segmentation",
    "whatsapp-marketing-automation-playbook",
    "whatsapp-marketing-automation-playbook-2026",
    "whatsapp-shopify-faq-produits",
    "whatsapp-shopify-integration-commandes-2026",
    "whatsapp-shopify-integration-guide-2026",
    "whatsapp-shopify-integration-sav-retours-2026",
    "whatsapp-shopify-retours-echanges",
    "whatsapp-shopify-segments-clients",
    "whatsapp-shopify-upsell-post-achat",
    "whatsapp-team-inbox-agent-ia-supervision",
    "whatsapp-team-inbox-guide-2026",
    "whatsapp-team-inbox-routage",
    "whatsapp-team-inbox-routage-sla-2026",
    "whatsapp-team-inbox-vs-agent-ia",
  ],
  en: [],
  de: [
    "whatsapp-ki-agent-vs-chatbot",
  ],
  nl: [],
};

/** Industry (secteur) pages under 250 words of body copy and not protected. */
const SECTEUR_NOINDEX: Record<SeoLocale, readonly string[]> = {
  fr: [
    "agence-marketing",
    "artisanat",
    "beaute-bien-etre",
    "commerce-detail",
    "courtier",
    "finance-comptabilite",
    "fitness-sport",
    "franchise",
    "juridique",
    "logistique",
    "recrutement-rh",
    "restaurant",
    "saas-tech",
    "tourisme-hotel",
    "veterinaire",
  ],
  en: [
    "agence-marketing",
    "artisanat",
    "assurance",
    "automobile",
    "beaute-bien-etre",
    "coach-infopreneur",
    "commerce-detail",
    "courtier",
    "ecommerce",
    "education",
    "finance-comptabilite",
    "fitness-sport",
    "franchise",
    "immobilier",
    "juridique",
    "logistique",
    "recrutement-rh",
    "sante",
    "tourisme-hotel",
    "veterinaire",
  ],
  de: [
    "agence-marketing",
    "assurance",
    "automobile",
    "beaute-bien-etre",
    "btp",
    "coach-infopreneur",
    "commerce-detail",
    "courtier",
    "ecommerce",
    "education",
    "finance-comptabilite",
    "fitness-sport",
    "franchise",
    "immobilier",
    "juridique",
    "logistique",
    "notaire",
    "recrutement-rh",
    "restaurant",
    "sante",
    "tourisme-hotel",
    "veterinaire",
  ],
  nl: [
    "agence-marketing",
    "artisanat",
    "assurance",
    "automobile",
    "beaute-bien-etre",
    "btp",
    "coach-infopreneur",
    "commerce-detail",
    "courtier",
    "ecommerce",
    "education",
    "finance-comptabilite",
    "fitness-sport",
    "franchise",
    "immobilier",
    "juridique",
    "logistique",
    "notaire",
    "restaurant",
    "saas-tech",
    "sante",
    "tourisme-hotel",
    "veterinaire",
  ],
};

const blogSets = Object.fromEntries(
  Object.entries(BLOG_NOINDEX).map(([locale, slugs]) => [locale, new Set(slugs)])
) as Record<SeoLocale, Set<string>>;

const secteurSets = Object.fromEntries(
  Object.entries(SECTEUR_NOINDEX).map(([locale, slugs]) => [locale, new Set(slugs)])
) as Record<SeoLocale, Set<string>>;

function asLocale(locale: string): SeoLocale | null {
  return locale === "fr" || locale === "en" || locale === "de" || locale === "nl" ? locale : null;
}

export function isNoindexBlogPost(slug: string, locale: string): boolean {
  const l = asLocale(locale);
  return l ? blogSets[l].has(slug) : false;
}

export function isNoindexSecteur(slug: string, locale: string): boolean {
  const l = asLocale(locale);
  return l ? secteurSets[l].has(slug) : false;
}

/**
 * Sister sites of the same portfolio. Links to them are commercial cross-links,
 * so they are rendered with rel="nofollow" (never as editorial citations).
 */
const PORTFOLIO_HOSTS = new Set([
  "achetervoiture.be", "agents-ia.pro", "ai-due.com", "assistanceseniors.ch", "boursier.be",
  "boursier.ch", "cbdeuropa.com", "epargne-suisse.ch", "estimation-bien.ch",
  "estimation-succession.ch", "iapmesuisse.ch", "job-emploi.ch", "lead-gene.com",
  "master-seller.fr", "meilleurartisan.ch", "prix-m2-suisse.ch", "recouvrementpro.ca",
  "sante-lamal.ch", "seo-swiss.ch", "seo-true.com", "stock-market.ch", "suisy.ch",
  "tesla-mag.ca", "tesla-mag.ch", "trust-vault.com", "trustly-ai.com", "vocalis-ai.org",
  "vocalis.blog", "vocalis.pro", "woman-cute.com", "xn--factureimpaye-mhb.fr",
]);

export function isPortfolioHref(href: string): boolean {
  try {
    const host = new URL(href).hostname.replace(/^www\./i, "").toLowerCase();
    return PORTFOLIO_HOSTS.has(host);
  } catch {
    return false;
  }
}
