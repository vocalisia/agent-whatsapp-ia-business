import type { NextConfig } from "next";
import path from "path";
import createNextIntlPlugin from "next-intl/plugin";
import { BLOG_SLUG_REDIRECTS } from "./lib/blog-redirects";

const withNextIntl = createNextIntlPlugin("./lib/i18n/request.ts");

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  outputFileTracingIncludes: {
    "/[locale]/blog/[slug]": ["./content/blog/**/*.mdx"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: false,
  },
  pageExtensions: ["js", "jsx", "ts", "tsx", "mdx"],
  async redirects() {
    return [
      // Keep the unprefixed legacy URL on the canonical French pricing page.
      { source: "/tarifs", destination: "/fr/tarifs", permanent: true },
      // Consolidate the legacy English duplicate onto the canonical comparison.
      { source: "/en/blog/meilleurs-agents-ia-whatsapp-comparatif-2026", destination: "/en/blog/best-whatsapp-ai-agents-comparison-2026", permanent: true },
      // Locale service indexes are legacy crawl targets; send them to the canonical service page.
      { source: "/:locale(fr|en|de|nl)/services", destination: "/:locale/services/agent-ia-whatsapp", permanent: true },
      // Ghost pages without locale prefix (legacy URLs Google still indexes)
      { source: "/blog/:slug*", destination: "/fr/blog/:slug*", permanent: true },
      { source: "/blog", destination: "/fr/blog", permanent: true },
      { source: "/services/:slug*", destination: "/fr/services/:slug*", permanent: true },
      { source: "/services", destination: "/fr/services/agent-ia-whatsapp", permanent: true },
      { source: "/secteurs/:slug*", destination: "/fr/secteurs/:slug*", permanent: true },
      { source: "/secteurs", destination: "/fr/secteurs", permanent: true },
      { source: "/comparatif/:slug*", destination: "/fr/comparatif/:slug*", permanent: true },
      { source: "/comparatif", destination: "/fr/comparatif", permanent: true },
      { source: "/auteur/:slug*", destination: "/fr/auteur/:slug*", permanent: true },
      { source: "/cas-clients", destination: "/fr/cas-clients", permanent: true },
      { source: "/integrations", destination: "/fr/integrations", permanent: true },
      { source: "/demo", destination: "/fr/demo", permanent: true },
      { source: "/securite", destination: "/fr/securite", permanent: true },
      { source: "/cookies", destination: "/fr/cookies", permanent: true },
      { source: "/mentions-legales", destination: "/fr/mentions-legales", permanent: true },
      { source: "/politique-confidentialite", destination: "/fr/politique-confidentialite", permanent: true },
      { source: "/roi", destination: "/fr/roi", permanent: true },
      { source: "/urgent", destination: "/fr/urgent", permanent: true },
      { source: "/social", destination: "/fr/social", permanent: true },
      { source: "/agent-commercial-whatsapp", destination: "/fr/agent-commercial-whatsapp", permanent: true },
      { source: "/contact", destination: "/fr/contact", permanent: true },
      // FR only: the generic targets below are noindex (pruned templated cluster members), so send the French legacy slugs to the indexable sibling instead.
      { source: "/fr/blog/questions-whatsapp-team-inbox", destination: "/fr/blog/whatsapp-team-inbox", permanent: true },
      { source: "/fr/blog/questions-no-code-whatsapp-chatbot", destination: "/fr/blog/no-code-whatsapp-chatbot-limites", permanent: true },
      { source: "/fr/blog/questions-chatbot-whatsapp-pme", destination: "/fr/blog/chatbot-whatsapp-business", permanent: true },
      { source: "/fr/blog/questions-whatsapp-marketing-automation", destination: "/fr/blog/whatsapp-marketing", permanent: true },
      { source: "/fr/blog/questions-whatsapp-business-api-2026", destination: "/fr/blog/whatsapp-business-api-cloud-vs-bsp", permanent: true },
      { source: "/fr/blog/questions-whatsapp-shopify-integration", destination: "/fr/blog/integrer-agent-ia-whatsapp-shopify", permanent: true },
      // EN/DE/NL legacy slugs: same-locale equivalent when one exists, otherwise straight to the indexable FR sibling (no hop through a noindex page).
      { source: "/en/blog/questions-whatsapp-team-inbox", destination: "/en/blog/whatsapp-team-inbox", permanent: true },
      { source: "/en/blog/questions-whatsapp-marketing-automation", destination: "/en/blog/whatsapp-marketing", permanent: true },
      { source: "/en/blog/questions-whatsapp-shopify-integration", destination: "/en/blog/integrer-agent-ia-whatsapp-shopify", permanent: true },
      { source: "/de/blog/questions-whatsapp-shopify-integration", destination: "/de/blog/whatsapp-ki-agent-shopify-integration", permanent: true },
      { source: "/nl/blog/questions-whatsapp-shopify-integration", destination: "/nl/blog/whatsapp-ai-agent-shopify-integreren", permanent: true },
      { source: "/:locale(de|nl)/blog/questions-whatsapp-team-inbox", destination: "/fr/blog/whatsapp-team-inbox", permanent: true },
      { source: "/:locale(en|de|nl)/blog/questions-no-code-whatsapp-chatbot", destination: "/fr/blog/no-code-whatsapp-chatbot-limites", permanent: true },
      { source: "/:locale(en|de|nl)/blog/questions-chatbot-whatsapp-pme", destination: "/fr/blog/chatbot-whatsapp-business", permanent: true },
      { source: "/:locale(de|nl)/blog/questions-whatsapp-marketing-automation", destination: "/fr/blog/whatsapp-marketing", permanent: true },
      { source: "/:locale(en|de|nl)/blog/questions-whatsapp-business-api-2026", destination: "/fr/blog/whatsapp-business-api-cloud-vs-bsp", permanent: true },
      // Legacy slugs whose same-locale target does not exist (EN/DE/NL): send to the live FR equivalent instead of a 404.
      { source: "/:locale(en|de|nl)/blog/questions-whatsapp-business-solution-provider", destination: "/fr/blog/whatsapp-business-solution-provider-choisir", permanent: true },
      { source: "/:locale(en|de|nl)/blog/questions-whatsapp-ai-agent", destination: "/fr/blog/whatsapp-ai-agent-guide-operations-2026", permanent: true },
      { source: "/:locale(de|nl)/blog/questions-whatsapp-ai-assistant", destination: "/fr/blog/whatsapp-ai-assistant", permanent: true },
      // The Twilio budget article only exists in FR: go there directly (avoids a 2-hop chain through the locale fallback redirect).
      { source: "/:locale(en|de|nl)/blog/questions-twilio-whatsapp-budget", destination: "/fr/blog/twilio-whatsapp-cadrage-budget-2026", permanent: true },
      // Former question-format blog slugs still referenced by Google: redirect only to the equivalent live article.
      { source: "/:locale(fr|en|de|nl)/blog/questions-twilio-whatsapp-budget", destination: "/:locale/blog/twilio-whatsapp-cadrage-budget-2026", permanent: true },
      { source: "/:locale(fr|en|de|nl)/blog/questions-whatsapp-business-solution-provider", destination: "/:locale/blog/whatsapp-business-solution-provider-choisir", permanent: true },
      { source: "/:locale(fr|en|de|nl)/blog/questions-whatsapp-team-inbox", destination: "/:locale/blog/whatsapp-team-inbox-ia", permanent: true },
      { source: "/:locale(fr|en|de|nl)/blog/questions-whatsapp-ai-assistant", destination: "/:locale/blog/whatsapp-ai-assistant", permanent: true },
      { source: "/:locale(fr|en|de|nl)/blog/questions-no-code-whatsapp-chatbot", destination: "/:locale/blog/no-code-whatsapp-chatbot-guide-2026", permanent: true },
      { source: "/:locale(fr|en|de|nl)/blog/questions-whatsapp-ai-agent", destination: "/:locale/blog/whatsapp-ai-agent-guide-operations-2026", permanent: true },
      { source: "/:locale(fr|en|de|nl)/blog/questions-chatbot-whatsapp-pme", destination: "/:locale/blog/chatbot-whatsapp-pme-2026", permanent: true },
      { source: "/:locale(fr|en|de|nl)/blog/questions-whatsapp-marketing-automation", destination: "/:locale/blog/whatsapp-marketing-automation-playbook-2026", permanent: true },
      { source: "/:locale(fr|en|de|nl)/blog/questions-whatsapp-business-api-2026", destination: "/:locale/blog/whatsapp-business-api-guide-entreprise-2026", permanent: true },
      { source: "/:locale(fr|en|de|nl)/blog/questions-whatsapp-shopify-integration", destination: "/:locale/blog/whatsapp-shopify-integration-guide-2026", permanent: true },
      // Duplicate blog twins and former 404 slugs with impressions (see lib/blog-redirects.ts).
      ...BLOG_SLUG_REDIRECTS.map((r) => ({
        source: `/${r.locale}/blog/${r.from}`,
        destination: `/${r.toLocale}/blog/${r.to}`,
        permanent: true,
      })),
      // English/DE/NL legal slug aliases
      { source: "/:locale(en|de|nl)/legal", destination: "/:locale/mentions-legales", permanent: true },
      { source: "/:locale(en|de|nl)/privacy-policy", destination: "/:locale/politique-confidentialite", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
