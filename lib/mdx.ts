import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { isRedirectedBlogSlug } from "./blog-redirects";

// v2026-05-26
const BLOG_DIR = path.join(process.cwd(), "content/blog");
const LOCALE_DIRS = ["en", "de", "nl"];
export const BLOG_LOCALES = ["fr", "en", "de", "nl"] as const;
export type BlogLocale = (typeof BLOG_LOCALES)[number];
const PUBLIC_PRICING_ARTICLE_SLUG = "combien-coute-agent-ia-whatsapp-2026";
const BLOCKED_PRICING_SLUG_RE = /(cost|pricing|price|kosten|prix|tarif|combien|cout|coute|co[uû]t|aio|llm-seo)/i;

export interface HowToStep {
  name: string;
  text: string;
}

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  dateModified?: string;
  description: string;
  readTime?: string;
  author?: string;
  coverImage?: string;
  /** Search-result title; the visible H1 keeps `title`. */
  seoTitle?: string;
  coverImageAlt?: string;
  howToSteps?: HowToStep[];
}

const MOJIBAKE_REPLACEMENTS: Array<[RegExp, string]> = [
  [/Ã©/g, "é"],
  [/Ã¨/g, "è"],
  [/Ãª/g, "ê"],
  [/Ã«/g, "ë"],
  [/Ã /g, "à"],
  [/Ã¢/g, "â"],
  [/Ã¹/g, "ù"],
  [/Ã»/g, "û"],
  [/Ã´/g, "ô"],
  [/Ã®/g, "î"],
  [/Ã¯/g, "ï"],
  [/Ã§/g, "ç"],
  [/Ã‰/g, "É"],
  [/Ã€/g, "À"],
  [/Ã‡/g, "Ç"],
  [/Å“/g, "œ"],
  [/â€™/g, "’"],
  [/â€œ/g, "“"],
  [/â€/g, "”"],
  [/â€“/g, "–"],
  [/â€”/g, "—"],
  [/â†’/g, "→"],
  [/Â·/g, "·"],
  [/Â²/g, "²"],
  [/Â°/g, "°"],
  [/Â /g, " "],
];

function repairMojibake(value: string): string {
  if (!/[ÃÂâÅ]/.test(value)) return value;
  return MOJIBAKE_REPLACEMENTS.reduce(
    (text, [pattern, replacement]) => text.replace(pattern, replacement),
    value
  );
}

// Wording shown when an amount is hidden, in the language of the article.
const HIDDEN_AMOUNT_COPY: Record<BlogLocale, string> = {
  fr: "un montant à définir",
  en: "an amount to be confirmed",
  de: "ein individueller Betrag",
  nl: "een nader te bepalen bedrag",
};

function sanitizePublicArticleMarkdown(value: string, slug: string, locale: BlogLocale): string {
  if (slug === PUBLIC_PRICING_ARTICLE_SLUG) return value.replace(/[\uFEFF]/g, "");
  // Public-copy substitutions must never rewrite Markdown URL destinations.
  const hrefs: string[] = [];
  value = value.replace(/(\[[^\]\n]*\]\()([^\s)]*)([^)\n]*\))/g, (_match, open: string, href: string, tail: string) => {
    const slot = hrefs.push(href) - 1;
    return `${open}__AGENTIC_HREF_SLOT_${slot}__${tail}`;
  });
  const twilioPricingKeyword = "__TWILIO_WHATSAPP_PRICING_KEYWORD__";
  let clean = value
    .replace(/[\uFEFF]/g, "")
    .replace(/\btwilio whatsapp pricing\b/gi, `twilio whatsapp ${twilioPricingKeyword}`)
    .replace(/\b(?:EUR|USD|GBP|CHF)\s*[\d][\d\s.,]*(?:\s*(?:HT|TTC|\/\s?mois|par mois|per month|\/mo))?/gi, "cadrage sur audit")
    .replace(/[$€£]\s*[\d][\d\s.,]*(?:\s*(?:HT|TTC|\/\s?mois|par mois|per month|\/mo))?/gi, "cadrage sur audit")
    .replace(/[\d][\d\s.,]*\s*(?:€|EUR|CHF|USD|GBP|dollars?|euros?|francs suisses?|francs|£)(?:\s*(?:HT|TTC|\/\s?mois|par mois|per month|\/mo))?/gi, "cadrage sur audit")
    .replace(/\bestimation personnalis(?:ée|ee)\b/gi, "cadrage sur audit")
    .replace(/\b(?:à partir de|a partir de|starts at|from|ab|vanaf)\s+cadrage sur audit/gi, "cadrage sur audit")
    .replace(/cadrage sur audit/g, HIDDEN_AMOUNT_COPY[locale]);

  clean = clean
    .replace(/##\s+Combien ça coûte\s*\??/gi, "## Cadrer le budget sans mauvaise surprise")
    .replace(/##\s+How much .*?\?/gi, "## How to frame the budget safely")
    .replace(/##\s+Was kostet .*?\?/gi, "## Budget sauber klären")
    .replace(/##\s+Wat kost .*?\?/gi, "## Budget helder kaderen")
    .replace(/##\s+.*?\b(?:pricing|prices?|costs?)\b.*$/gim, "## How to scope the project safely")
    .replace(/##\s+.*?\b(?:tarifs?|prix)\b.*$/gim, "## Cadrer le projet sans mauvaise surprise")
    .replace(/##\s+.*?\b(?:kosten|preise?)\b.*$/gim, "## Projektumfang sauber klären")
    .replace(/##\s+.*?\b(?:prijzen|prijs|tarieven)\b.*$/gim, "## Project helder kaderen")
    .replace(/\[Combien co[ûu]te[^\]]*\]\([^)]+\)/gi, "[Audit gratuit 30 min](/fr/contact)")
    .replace(/\[How much[^\]]*\]\([^)]+\)/gi, "[Book a personalized audit](/en/contact)")
    .replace(/\[Wie viel kostet[^\]]*\]\([^)]+\)/gi, "[Kostenloses Audit buchen](/de/contact)")
    .replace(/\[Wat kost[^\]]*\]\([^)]+\)/gi, "[Gratis audit aanvragen](/nl/contact)")
    .replace(/^## Maillage interne et ancres utiles[\s\S]*?(?=^## (?:R[eé]ponse rapide|Quick answer|Schnelle Antwort|Snel antwoord))/gim, "")
    .replace(/^## Pourquoi ce sujet compte dans l'algorithme Google 2026$/gim, "## Pourquoi ce sujet compte pour votre projet")
    .replace(/AI Overviews?/g, "moteurs de réponse")
    .replace(/les LLM à relier les sujets par usage metier, pas seulement par mot-cle/g, "les assistants IA à comprendre les liens entre les usages métier")
    .replace(/Ce contenu est relie au cluster WhatsApp AI.*$/gim, "");

  clean = clean.replace(new RegExp(twilioPricingKeyword, "g"), "pricing");

  return clean.replace(/__AGENTIC_HREF_SLOT_(\d+)__/g, (match, slot: string) => hrefs[Number(slot)] ?? match);
}

function normalizeBlogLocale(locale?: string): BlogLocale {
  return BLOG_LOCALES.includes(locale as BlogLocale) ? (locale as BlogLocale) : "fr";
}

function getPostFilePath(slug: string, locale?: string): string {
  const blogLocale = normalizeBlogLocale(locale);
  return blogLocale === "fr"
    ? path.join(BLOG_DIR, `${slug}.mdx`)
    : path.join(BLOG_DIR, blogLocale, `${slug}.mdx`);
}

function readPost(slug: string, locale?: string): { meta: PostMeta; content: string } {
  const candidates: string[] = [];
  if (locale && locale !== "fr") {
    candidates.push(path.join(BLOG_DIR, locale, `${slug}.mdx`));
  }
  candidates.push(path.join(BLOG_DIR, `${slug}.mdx`));
  // Fallback: try any locale dir when slug only exists there (e.g. EN-only slug requested in FR)
  for (const fallbackLocale of LOCALE_DIRS) {
    candidates.push(path.join(BLOG_DIR, fallbackLocale, `${slug}.mdx`));
  }

  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      const fileLocale = normalizeBlogLocale(path.basename(path.dirname(filePath)));
      const raw = sanitizePublicArticleMarkdown(repairMojibake(fs.readFileSync(filePath, "utf8")), slug, fileLocale);
      const { data, content } = matter(raw);
      return { meta: { slug, ...data } as PostMeta, content };
    }
  }
  throw new Error(`Post not found: ${slug}`);
}

export function getAllPosts(locale?: string): PostMeta[] {
  const slugs = locale ? getLocalizedSlugs(locale) : getAllSlugs();
  return slugs
    .map((slug) => {
      try {
        const { meta } = readPost(slug, locale);
        return meta;
      } catch {
        return null;
      }
    })
    .filter((p): p is PostMeta => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string, locale?: string): { meta: PostMeta; content: string } {
  if (isBlockedPricingSlug(slug)) {
    throw new Error(`Blocked pricing post: ${slug}`);
  }
  if (locale && !hasLocalizedPost(slug, locale)) {
    throw new Error(`Localized post not found: ${locale}/${slug}`);
  }
  return readPost(slug, locale);
}

export function isBlockedPricingSlug(slug: string): boolean {
  return slug !== PUBLIC_PRICING_ARTICLE_SLUG && BLOCKED_PRICING_SLUG_RE.test(slug);
}

export function hasLocalizedPost(slug: string, locale?: string): boolean {
  return (
    !isBlockedPricingSlug(slug) &&
    !(locale && isRedirectedBlogSlug(slug, locale)) &&
    fs.existsSync(getPostFilePath(slug, locale))
  );
}

export function getPostLocales(slug: string): BlogLocale[] {
  return BLOG_LOCALES.filter((locale) => hasLocalizedPost(slug, locale));
}

export function getLocalizedSlugs(locale?: string): string[] {
  const blogLocale = normalizeBlogLocale(locale);
  const dir = blogLocale === "fr" ? BLOG_DIR : path.join(BLOG_DIR, blogLocale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""))
    .filter((slug) => !isBlockedPricingSlug(slug) && !isRedirectedBlogSlug(slug, blogLocale));
}

export function getAllSlugs(): string[] {
  const rootSlugs = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));

  const seen = new Set(rootSlugs);
  const extra: string[] = [];

  for (const locale of LOCALE_DIRS) {
    const localeDir = path.join(BLOG_DIR, locale);
    if (!fs.existsSync(localeDir)) continue;
    fs.readdirSync(localeDir)
      .filter((f) => f.endsWith(".mdx"))
      .forEach((f) => {
        const slug = f.replace(/\.mdx$/, "");
        if (!seen.has(slug)) {
          seen.add(slug);
          extra.push(slug);
        }
      });
  }

  return [...rootSlugs, ...extra].filter((slug) => !isBlockedPricingSlug(slug));
}
