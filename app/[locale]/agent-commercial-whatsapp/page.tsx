import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, MessageCircle, ShieldCheck, UserRoundCheck } from "lucide-react";

type Locale = "fr" | "en" | "de" | "nl";

const baseUrl = "https://agentic-whatsup.com";
const locales: Locale[] = ["fr", "en", "de", "nl"];

const copy = {
  fr: {
    title: "Agent commercial IA sur WhatsApp | Agentic Whatsup",
    description: "Qualifiez les demandes reçues sur WhatsApp, répondez aux questions récurrentes et transmettez les conversations utiles à votre équipe. Étudions votre cas lors d'un audit gratuit.",
    eyebrow: "Agent commercial IA · WhatsApp Business",
    heading: "Chaque demande WhatsApp mérite une réponse utile.",
    intro: "Un agent IA peut répondre à partir de vos informations, recueillir le besoin du prospect et transmettre le contexte à votre équipe. Nous définissons avec vous ce qui peut être automatisé et ce qui doit rester humain.",
    primary: "Réserver mon audit gratuit",
    secondary: "Voir les démonstrations", pricing: "Voir les tarifs",
    reassurance: "30 minutes pour cadrer votre besoin, sans engagement.",
    exampleLabel: "Exemple de conversation · scénario illustratif",
    exampleClient: "Bonjour, je cherche une solution pour mon équipe. Peut-on en parler ?",
    exampleAgent: "Bien sûr. Pour préparer l'échange, combien de personnes utilisent WhatsApp et quelles demandes recevez-vous le plus souvent ? Je transmettrai votre réponse à un conseiller.",
    exampleNote: "Les réponses et les transferts sont configurés selon vos règles métier.",
    problemEyebrow: "Le point de départ",
    problemTitle: "Vos prospects écrivent quand ils en ont besoin.",
    problemText: "Quand les messages arrivent hors des horaires de l'équipe ou se répètent, le suivi devient difficile. Un premier échange structuré aide à conserver le contexte et à orienter chaque demande.",
    capabilityTitle: "Ce que l'agent peut prendre en charge",
    capabilities: [
      { title: "Répondre aux questions courantes", text: "S'appuyer sur les informations que vous validez : offres, horaires, conditions et réponses fréquentes." },
      { title: "Qualifier un besoin", text: "Poser les bonnes questions et réunir les éléments utiles avant qu'un commercial reprenne la conversation." },
      { title: "Passer le relais", text: "Transmettre les cas complexes ou sensibles à une personne, avec le contexte déjà recueilli." },
    ],
    scopeNote: "La prise de rendez-vous et les connexions CRM dépendent des outils et des accès disponibles. Nous les vérifions pendant l'audit.",
    processEyebrow: "Un déploiement cadré",
    processTitle: "De votre usage réel à un scénario testable",
    steps: [
      { title: "Comprendre vos conversations", text: "Nous examinons vos volumes, les questions fréquentes, vos outils et les situations qui exigent un humain." },
      { title: "Définir les réponses et les limites", text: "Nous préparons les sources, les questions de qualification et les règles de transfert à valider avec vous." },
      { title: "Tester avant d'étendre", text: "Nous vérifions des scénarios représentatifs, corrigeons les réponses et convenons des mesures de suivi." },
    ],
    guardrailTitle: "Votre équipe garde la main.",
    guardrailText: "L'agent n'a pas à inventer un prix, promettre un délai ou traiter seul une demande sensible. Les règles de réponse et d'escalade se décident avec vous avant l'activation.",
    faqTitle: "Questions fréquentes",
    faq: [
      { q: "Faut-il changer de numéro WhatsApp ?", a: "Nous vérifions votre configuration WhatsApp Business et les options de connexion avant de proposer une mise en place. Le parcours dépend de votre situation actuelle." },
      { q: "L'agent peut-il se connecter à notre CRM ?", a: "C'est possible selon votre CRM, ses accès et le scénario retenu. Nous confirmons la faisabilité pendant l'audit." },
      { q: "Que se passe-t-il si l'agent ne sait pas répondre ?", a: "Nous définissons une réponse de repli et un transfert vers votre équipe pour les demandes qui dépassent son périmètre." },
    ],
    finalTitle: "Voyons si un agent WhatsApp est adapté à votre activité.",
    finalText: "Présentez-nous vos échanges actuels et vos objectifs. Vous repartirez avec un périmètre clair pour un premier essai.",
  },
  en: {
    title: "WhatsApp AI Sales Agent | Agentic Whatsup",
    description: "Qualify WhatsApp enquiries, answer recurring questions and hand useful conversations to your team. Explore your use case in a free consultation.",
    eyebrow: "AI sales agent · WhatsApp Business",
    heading: "Every WhatsApp enquiry deserves a useful answer.",
    intro: "An AI agent can answer from your approved information, collect a prospect's needs and pass the context to your team. Together, we define what can be automated and what needs a person.",
    primary: "Book a free consultation",
    secondary: "Explore the demos", pricing: "See pricing",
    reassurance: "A 30-minute conversation to define your needs, with no obligation.",
    exampleLabel: "Example conversation · illustrative scenario",
    exampleClient: "Hello, I'm looking for a solution for my team. Can we talk?",
    exampleAgent: "Of course. To prepare the conversation, how many people use WhatsApp and which enquiries do you receive most often? I'll pass your answer to an adviser.",
    exampleNote: "Responses and handoffs are configured to your business rules.",
    problemEyebrow: "The starting point",
    problemTitle: "Prospects write when they need you.",
    problemText: "When messages arrive outside team hours or repeat, follow-up gets harder. A structured first exchange helps preserve context and route each request.",
    capabilityTitle: "What the agent can handle",
    capabilities: [
      { title: "Answer common questions", text: "Use information you approve: offers, opening hours, terms and frequently asked questions." },
      { title: "Qualify an enquiry", text: "Ask relevant questions and collect useful details before a salesperson takes over." },
      { title: "Hand over to a person", text: "Route complex or sensitive cases to your team with the context already collected." },
    ],
    scopeNote: "Appointment booking and CRM connections depend on your tools and available access. We check them during the consultation.",
    processEyebrow: "A defined rollout",
    processTitle: "From real conversations to a testable scenario",
    steps: [
      { title: "Understand your conversations", text: "We review message volumes, common questions, your tools and cases that need a person." },
      { title: "Set answers and boundaries", text: "We prepare the sources, qualification questions and handoff rules for your approval." },
      { title: "Test before expanding", text: "We check representative scenarios, adjust responses and agree on how to measure results." },
    ],
    guardrailTitle: "Your team stays in control.",
    guardrailText: "The agent should not invent a price, promise a deadline or handle a sensitive request alone. We agree on response and escalation rules before activation.",
    faqTitle: "Frequently asked questions",
    faq: [
      { q: "Do we need a new WhatsApp number?", a: "We review your WhatsApp Business setup and connection options before recommending an approach. The route depends on your current setup." },
      { q: "Can the agent connect to our CRM?", a: "This depends on your CRM, access and chosen workflow. We confirm feasibility during the consultation." },
      { q: "What if the agent cannot answer?", a: "We define a fallback response and a handoff to your team for requests outside its scope." },
    ],
    finalTitle: "Let's see whether a WhatsApp agent fits your business.",
    finalText: "Tell us about your current conversations and goals. Leave with a clear scope for an initial trial.",
  },
  de: {
    title: "KI-Vertriebsagent für WhatsApp | Agentic Whatsup",
    description: "Qualifizieren Sie WhatsApp-Anfragen, beantworten Sie wiederkehrende Fragen und übergeben Sie Gespräche an Ihr Team. Besprechen Sie Ihren Anwendungsfall kostenlos.",
    eyebrow: "KI-Vertriebsagent · WhatsApp Business",
    heading: "Jede WhatsApp-Anfrage verdient eine hilfreiche Antwort.",
    intro: "Ein KI-Agent kann anhand Ihrer freigegebenen Informationen antworten, den Bedarf erfassen und den Kontext an Ihr Team übergeben. Gemeinsam legen wir fest, was automatisiert werden kann und wo ein Mensch nötig ist.",
    primary: "Kostenloses Gespräch buchen",
    secondary: "Demos ansehen", pricing: "Preise ansehen",
    reassurance: "30 Minuten zur Klärung Ihres Bedarfs, unverbindlich.",
    exampleLabel: "Beispielgespräch · illustratives Szenario",
    exampleClient: "Guten Tag, ich suche eine Lösung für mein Team. Können wir sprechen?",
    exampleAgent: "Gerne. Wie viele Personen nutzen WhatsApp und welche Anfragen erhalten Sie am häufigsten? Ich leite Ihre Antwort an eine Fachperson weiter.",
    exampleNote: "Antworten und Übergaben folgen Ihren Geschäftsregeln.",
    problemEyebrow: "Der Ausgangspunkt",
    problemTitle: "Interessenten schreiben, wenn sie Bedarf haben.",
    problemText: "Nachrichten außerhalb der Arbeitszeit und wiederkehrende Fragen erschweren die Nachverfolgung. Ein strukturierter erster Austausch hält den Kontext fest und ordnet jede Anfrage zu.",
    capabilityTitle: "Was der Agent übernehmen kann",
    capabilities: [
      { title: "Häufige Fragen beantworten", text: "Freigegebene Informationen zu Angeboten, Öffnungszeiten, Bedingungen und häufigen Fragen nutzen." },
      { title: "Bedarf qualifizieren", text: "Passende Fragen stellen und wichtige Angaben vor der Übergabe an den Vertrieb erfassen." },
      { title: "An Menschen übergeben", text: "Komplexe oder sensible Fälle mit dem vorhandenen Kontext an Ihr Team weiterleiten." },
    ],
    scopeNote: "Terminbuchung und CRM-Anbindungen hängen von Ihren Werkzeugen und Zugängen ab. Wir prüfen dies im Gespräch.",
    processEyebrow: "Eine klar geplante Einführung",
    processTitle: "Von echten Anfragen zu einem prüfbaren Ablauf",
    steps: [
      { title: "Gespräche verstehen", text: "Wir betrachten Nachrichtenvolumen, häufige Fragen, Ihre Werkzeuge und Fälle für Ihr Team." },
      { title: "Antworten und Grenzen festlegen", text: "Wir bereiten Quellen, Qualifizierungsfragen und Übergaberegeln zur Freigabe vor." },
      { title: "Vor der Ausweitung testen", text: "Wir prüfen typische Szenarien, verbessern Antworten und legen Messgrößen fest." },
    ],
    guardrailTitle: "Ihr Team behält die Kontrolle.",
    guardrailText: "Der Agent soll keine Preise erfinden, Fristen zusagen oder sensible Anfragen allein bearbeiten. Antwort- und Eskalationsregeln legen wir vor der Aktivierung gemeinsam fest.",
    faqTitle: "Häufige Fragen",
    faq: [
      { q: "Brauchen wir eine neue WhatsApp-Nummer?", a: "Wir prüfen Ihre WhatsApp-Business-Konfiguration und die Anschlussmöglichkeiten, bevor wir eine Lösung empfehlen." },
      { q: "Kann der Agent an unser CRM angebunden werden?", a: "Das hängt von Ihrem CRM, den Zugängen und dem Ablauf ab. Wir prüfen die Machbarkeit im Gespräch." },
      { q: "Was passiert, wenn der Agent keine Antwort weiß?", a: "Wir definieren eine Ausweichantwort und die Übergabe an Ihr Team für Anfragen außerhalb seines Bereichs." },
    ],
    finalTitle: "Prüfen wir, ob ein WhatsApp-Agent zu Ihrem Unternehmen passt.",
    finalText: "Zeigen Sie uns Ihre aktuellen Gespräche und Ziele. Gemeinsam definieren wir einen ersten Test.",
  },
  nl: {
    title: "AI-verkoopassistent voor WhatsApp | Agentic Whatsup",
    description: "Kwalificeer WhatsApp-aanvragen, beantwoord terugkerende vragen en draag gesprekken over aan uw team. Bespreek uw situatie in een gratis gesprek.",
    eyebrow: "AI-verkoopassistent · WhatsApp Business",
    heading: "Elke WhatsApp-aanvraag verdient een nuttig antwoord.",
    intro: "Een AI-assistent kan antwoorden op basis van uw goedgekeurde informatie, de behoefte van een prospect verzamelen en de context aan uw team doorgeven. Samen bepalen we wat geautomatiseerd kan worden en wanneer een mens nodig is.",
    primary: "Plan een gratis gesprek",
    secondary: "Bekijk de demo's", pricing: "Bekijk de prijzen",
    reassurance: "30 minuten om uw behoefte te bespreken, vrijblijvend.",
    exampleLabel: "Voorbeeldgesprek · illustratief scenario",
    exampleClient: "Hallo, ik zoek een oplossing voor mijn team. Kunnen we praten?",
    exampleAgent: "Natuurlijk. Hoeveel mensen gebruiken WhatsApp en welke vragen ontvangt u het vaakst? Ik geef uw antwoord door aan een adviseur.",
    exampleNote: "Antwoorden en overdracht volgen uw bedrijfsregels.",
    problemEyebrow: "Het vertrekpunt",
    problemTitle: "Prospects schrijven wanneer zij u nodig hebben.",
    problemText: "Berichten buiten werktijd en terugkerende vragen maken opvolging lastig. Een gestructureerd eerste gesprek bewaart de context en helpt elke aanvraag op de juiste plek te krijgen.",
    capabilityTitle: "Wat de assistent kan afhandelen",
    capabilities: [
      { title: "Veelgestelde vragen beantwoorden", text: "Werken met informatie die u goedkeurt: aanbod, openingstijden, voorwaarden en antwoorden op veelgestelde vragen." },
      { title: "Een aanvraag kwalificeren", text: "Relevante vragen stellen en belangrijke gegevens verzamelen voordat een verkoper overneemt." },
      { title: "Overdragen aan een persoon", text: "Complexe of gevoelige gevallen met de verzamelde context naar uw team sturen." },
    ],
    scopeNote: "Afspraken en CRM-koppelingen zijn afhankelijk van uw systemen en toegangsrechten. We toetsen dit tijdens het gesprek.",
    processEyebrow: "Een afgebakende invoering",
    processTitle: "Van echte gesprekken naar een testbaar scenario",
    steps: [
      { title: "Gesprekken begrijpen", text: "We bekijken berichtvolume, veelgestelde vragen, uw systemen en situaties die een mens vereisen." },
      { title: "Antwoorden en grenzen bepalen", text: "We bereiden bronnen, kwalificatievragen en overdrachtsregels voor uw goedkeuring voor." },
      { title: "Testen voor uitbreiding", text: "We toetsen representatieve scenario's, verbeteren antwoorden en spreken meetpunten af." },
    ],
    guardrailTitle: "Uw team houdt de regie.",
    guardrailText: "De assistent hoort geen prijzen te verzinnen, termijnen te beloven of gevoelige aanvragen alleen te behandelen. We bepalen antwoord- en escalatieregels vóór activering.",
    faqTitle: "Veelgestelde vragen",
    faq: [
      { q: "Hebben we een nieuw WhatsApp-nummer nodig?", a: "We bekijken uw WhatsApp Business-instellingen en aansluitmogelijkheden voordat we een aanpak adviseren." },
      { q: "Kan de assistent aan ons CRM worden gekoppeld?", a: "Dat hangt af van uw CRM, toegang en gekozen werkwijze. We toetsen de haalbaarheid tijdens het gesprek." },
      { q: "Wat gebeurt er als de assistent iets niet weet?", a: "We spreken een standaardantwoord en overdracht aan uw team af voor vragen buiten het bereik." },
    ],
    finalTitle: "Laten we bekijken of een WhatsApp-assistent bij uw bedrijf past.",
    finalText: "Vertel ons over uw huidige gesprekken en doelen. Samen bepalen we een duidelijke eerste proef.",
  },
} satisfies Record<Locale, {
  title: string; description: string; eyebrow: string; heading: string; intro: string;
  primary: string; secondary: string; pricing: string; reassurance: string; exampleLabel: string;
  exampleClient: string; exampleAgent: string; exampleNote: string; problemEyebrow: string;
  problemTitle: string; problemText: string; capabilityTitle: string;
  capabilities: { title: string; text: string }[]; scopeNote: string; processEyebrow: string;
  processTitle: string; steps: { title: string; text: string }[]; guardrailTitle: string;
  guardrailText: string; faqTitle: string; faq: { q: string; a: string }[];
  finalTitle: string; finalText: string;
}>;

function getLocale(value: string): Locale {
  return locales.includes(value as Locale) ? (value as Locale) : "fr";
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = getLocale((await params).locale);
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: `${baseUrl}/${locale}/agent-commercial-whatsapp`,
      languages: Object.fromEntries([...locales.map((language) => [language, `${baseUrl}/${language}/agent-commercial-whatsapp`]), ["x-default", `${baseUrl}/fr/agent-commercial-whatsapp`]]),
    },
  };
}

export default async function SalesPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  const t = copy[locale];
  const canonicalUrl = `${baseUrl}/${locale}/agent-commercial-whatsapp`;
  const structuredData = [
    { "@context": "https://schema.org", "@type": "Service", "@id": `${canonicalUrl}#service`, name: t.title, url: canonicalUrl, provider: { "@type": "Organization", "@id": `${baseUrl}/#organization`, name: "Agentic Whatsup" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Agentic Whatsup", item: baseUrl },
      { "@type": "ListItem", position: 2, name: t.title, item: canonicalUrl },
    ] },
  ];

  return (
    <>
      {structuredData.map((entry, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entry).replace(/</g, "\\u003c") }} />
      ))}
      <div className="bg-bg text-white">
        <section className="relative overflow-hidden border-b border-surface-2 px-4 pb-20 pt-20 sm:pt-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(37,211,102,0.11),transparent_45%)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-wa/30 bg-wa/10 px-4 py-2 text-sm font-semibold text-wa"><MessageCircle size={16} aria-hidden="true" />{t.eyebrow}</p>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{t.heading}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{t.intro}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={`/${locale}/contact`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-wa px-6 py-3 font-bold text-bg transition-colors hover:bg-wa-hover focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-wa">{t.primary}<ArrowRight size={18} aria-hidden="true" /></Link>
                <Link href={`/${locale}/demo`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 px-6 py-3 font-semibold text-white transition-colors hover:border-wa hover:text-wa focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-wa">{t.secondary}<ArrowUpRight size={18} aria-hidden="true" /></Link>
              </div>
              <p className="mt-4 text-sm text-slate-400">{t.reassurance} <Link href={"/" + locale + "/tarifs"} className="ml-2 font-semibold text-wa underline underline-offset-4 hover:text-white">{t.pricing}</Link></p>
            </div>
            <div className="rounded-3xl border border-slate-700 bg-surface p-5 shadow-2xl shadow-black/30 sm:p-7" aria-label={t.exampleLabel}>
              <div className="flex items-center gap-3 border-b border-slate-700 pb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-wa/15 text-wa"><MessageCircle size={22} aria-hidden="true" /></span>
                <span className="text-sm font-semibold text-slate-200">{t.exampleLabel}</span>
              </div>
              <div className="mt-6 flex justify-end"><p className="max-w-[85%] rounded-2xl rounded-br-sm bg-wa/20 px-4 py-3 leading-relaxed text-slate-100">{t.exampleClient}</p></div>
              <div className="mt-4 flex justify-start"><p className="max-w-[90%] rounded-2xl rounded-bl-sm bg-surface-2 px-4 py-3 leading-relaxed text-slate-100">{t.exampleAgent}</p></div>
              <p className="mt-6 border-t border-slate-700 pt-4 text-sm text-slate-400">{t.exampleNote}</p>
            </div>
          </div>
        </section>

        <section className="px-4 py-20" aria-labelledby="sales-problem">
          <div className="mx-auto max-w-5xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-wa">{t.problemEyebrow}</p>
            <h2 id="sales-problem" className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">{t.problemTitle}</h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">{t.problemText}</p>
          </div>
        </section>

        <section className="bg-surface/60 px-4 py-20" aria-labelledby="sales-capabilities">
          <div className="mx-auto max-w-6xl">
            <h2 id="sales-capabilities" className="text-3xl font-bold tracking-tight sm:text-4xl">{t.capabilityTitle}</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {t.capabilities.map((item) => (
                <article key={item.title} className="rounded-2xl border border-slate-700 bg-bg p-6">
                  <Check className="mb-5 text-wa" size={24} aria-hidden="true" />
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-300">{item.text}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 max-w-4xl text-sm leading-relaxed text-slate-400">{t.scopeNote}</p>
          </div>
        </section>

        <section className="px-4 py-20" aria-labelledby="sales-process">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-wa">{t.processEyebrow}</p>
            <h2 id="sales-process" className="text-3xl font-bold tracking-tight sm:text-4xl">{t.processTitle}</h2>
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {t.steps.map((step, index) => (
                <li key={step.title} className="rounded-2xl border border-slate-700 p-6">
                  <span className="text-3xl font-bold text-wa">0{index + 1}</span>
                  <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-300">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-y border-wa/20 bg-wa/5 px-4 py-16" aria-labelledby="sales-guardrail">
          <div className="mx-auto flex max-w-5xl flex-col gap-5 md:flex-row md:items-start">
            <UserRoundCheck className="shrink-0 text-wa" size={32} aria-hidden="true" />
            <div><h2 id="sales-guardrail" className="text-2xl font-bold sm:text-3xl">{t.guardrailTitle}</h2><p className="mt-3 max-w-3xl leading-relaxed text-slate-300">{t.guardrailText}</p></div>
          </div>
        </section>

        <section className="px-4 py-20" aria-labelledby="sales-faq">
          <div className="mx-auto max-w-4xl">
            <h2 id="sales-faq" className="text-3xl font-bold tracking-tight sm:text-4xl">{t.faqTitle}</h2>
            <div className="mt-8 divide-y divide-slate-700 border-y border-slate-700">
              {t.faq.map((item) => (
                <div key={item.q} className="py-6"><h3 className="text-lg font-semibold">{item.q}</h3><p className="mt-2 leading-relaxed text-slate-300">{item.a}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface px-4 py-20" aria-labelledby="sales-final">
          <div className="mx-auto max-w-4xl text-center">
            <ShieldCheck className="mx-auto mb-5 text-wa" size={34} aria-hidden="true" />
            <h2 id="sales-final" className="text-3xl font-bold tracking-tight sm:text-4xl">{t.finalTitle}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{t.finalText}</p>
            <Link href={`/${locale}/contact`} className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-wa px-7 py-3 font-bold text-bg transition-colors hover:bg-wa-hover focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-wa">{t.primary}<ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </section>
      </div>
    </>
  );
}
