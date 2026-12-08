export type NormalizeBlogHrefOpts = {
  blogPathPrefix?: string;
  sameOriginHosts?: string[];
};

function hostKey(host: string): string {
  return host.replace(/^www\./i, "").toLowerCase();
}

function normalizeUnrepairedBlogMarkdownHref(
  raw: string,
  locale: string,
  opts?: NormalizeBlogHrefOpts
): string {
  const blogBase = (opts?.blogPathPrefix ?? `/${locale}/blog`).replace(/\/$/, "");
  const hosts = new Set((opts?.sameOriginHosts ?? []).map(hostKey));

  const h = raw.trim();
  if (!h) return "#";
  if (/^mailto:/i.test(h) || /^tel:/i.test(h) || h.startsWith("#")) return h;

  if (/^https?:\/\//i.test(h)) {
    try {
      const u = new URL(h);
      if (hosts.has(hostKey(u.hostname))) {
        return u.pathname + u.search + u.hash || "/";
      }
      return h;
    } catch {
      return h;
    }
  }

  if (h.startsWith("//")) return h;
  if (h.startsWith("/")) return h;
  if (/^[a-z]{2}\/blog\//i.test(h)) return `/${h}`;
  if (/^blog\//i.test(h)) return `${blogBase}/${h.slice(5)}`;
  if (!h.includes("/")) return `${blogBase}/${h}`;
  return `/${h.replace(/^\/+/, "")}`;
}

// Exact published destinations verified against the current locale inventory.
const REPAIRED_BLOG_HREFS: Record<string, string> = {
  "/en/blog/5-use-cases-whatsapp-ai-agent": "/en/blog/5-whatsapp-ai-agent-use-cases",
  "/en/blog/ai-whatsapp-photo-analysis": "/en/blog/analyze-customer-photos-whatsapp-ai",
  "/en/blog/analyse-customer-photos-ai-whatsapp": "/en/blog/analyze-customer-photos-whatsapp-ai",
  "/de/blog/5-anwendungsfaelle-ki-agent-whatsapp": "/de/blog/5-anwendungsfaelle-whatsapp-ki-agent",
  "/de/blog/5-anwendungsfaelle-whatsapp-ia-agent": "/de/blog/5-anwendungsfaelle-whatsapp-ki-agent",
  "/de/blog/chatbot-whatsapp-unternehmen-automatisierung": "/de/blog/whatsapp-chatbot-unternehmen-automatisierung",
  "/de/blog/dsgvo-whatsapp-ia-guide": "/de/blog/dsgvo-whatsapp-ki-leitfaden",
  "/de/blog/dsgvo-whatsapp-ia-leitfaden": "/de/blog/dsgvo-whatsapp-ki-leitfaden",
  "/de/blog/ki-agent-whatsapp-vs-chatbot": "/de/blog/whatsapp-ki-agent-vs-chatbot",
  "/de/blog/kundenfotos-ki-whatsapp": "/de/blog/kundenfotos-analysieren-whatsapp-ki",
  "/de/blog/wie-funktioniert-agent-ia-whatsapp": "/de/blog/wie-whatsapp-ki-agent-funktioniert",
  "/de/blog/wie-funktioniert-ki-agent-whatsapp": "/de/blog/wie-whatsapp-ki-agent-funktioniert",
  "/de/blog/wie-funktioniert-whatsapp-ia-agent": "/de/blog/wie-whatsapp-ki-agent-funktioniert",
  "/de/kontakt": "/de/contact",
  "/nl/blog/5-casussen-whatsapp-ai-agent": "/nl/blog/5-toepassingen-whatsapp-ai-agent",
  "/nl/blog/ai-agent-whatsapp-vs-chatbot": "/nl/blog/whatsapp-ai-agent-vs-chatbot",
  "/nl/blog/avg-whatsapp-ia-gids": "/nl/blog/avg-whatsapp-ai-gids",
  "/nl/blog/chatbot-whatsapp-bedrijven-automatisering": "/nl/blog/whatsapp-chatbot-bedrijf-automatisering",
  "/nl/blog/hoe-werkt-ai-agent-whatsapp": "/nl/blog/hoe-werkt-whatsapp-ai-agent",
  "/nl/blog/klantfoto-analyse-whatsapp-ia": "/nl/blog/klantfotos-analyseren-whatsapp-ai",
  "/nl/blog/klantfotos-analyseren-ai-whatsapp": "/nl/blog/klantfotos-analyseren-whatsapp-ai",
  "/nl/blog/leads-kwalificeren-whatsapp-b2b": "/nl/blog/whatsapp-b2b-leadkwalificatie",
  "/nl/blog/rgpd-whatsapp-ia-gids": "/nl/blog/avg-whatsapp-ai-gids",
  "/nl/blog/whatsapp-chatbot-bedrijven-effectieve-automatisering": "/nl/blog/whatsapp-chatbot-bedrijf-automatisering",
  "/de/blog/was-Umfang-whatsapp-ia-agent-2026": "/de/contact",
  "/de/blog/wie-viel-Umfang-agent-ia-whatsapp-2026": "/de/contact",
  "/de/blog/wie-viel-Umfang-ki-agent-whatsapp-2026": "/de/contact",
  "/en/blog/how-much-does-a-whatsapp-ai-agent-scope-2026": "/en/contact",
  "/en/blog/whatsapp-ai-agent-scope-2026": "/en/contact",
  "/nl/blog/Umfang-whatsapp-ai-agent-2026": "/nl/contact",
  "/nl/blog/hoeveel-kost-whatsapp-ai-agent-2026": "/nl/contact",
  "/de/blog/wie-viel-kostet-agent-ia-whatsapp-2026": "/de/contact",
  "/de/blog/wie-viel-kostet-ki-agent-whatsapp-2026": "/de/contact",
  "/de/blog/was-kostet-whatsapp-ia-agent-2026": "/de/contact"
};

export function normalizeBlogMarkdownHref(raw: string, locale: string, opts?: NormalizeBlogHrefOpts): string {
  const normalized = normalizeUnrepairedBlogMarkdownHref(raw, locale, opts);
  const pathname = normalized.split(/[?#]/, 1)[0];
  const target = Object.prototype.hasOwnProperty.call(REPAIRED_BLOG_HREFS, pathname)
    ? REPAIRED_BLOG_HREFS[pathname]
    : undefined;
  return target ? target + normalized.slice(pathname.length) : normalized;
}
