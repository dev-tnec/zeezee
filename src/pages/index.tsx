// ZeeZee marketing landing page, public front door at /.
//
// Recreated in the CSQ landing structure (hero with coded dashboard preview,
// channel strip, triptych feature cards, how-it-works, pricing, cost
// estimator, scrub principle block, FAQ + animated CTA) with the feature
// content of an all-in-one omnichannel CRM: marketing campaigns, AI chatbots,
// unified inbox, integrations. Phosphor icons, cn + Tailwind,
// IntersectionObserver reveals, CSS scroll-driven scrub, Plus Jakarta Sans
// display font. One green accent, zero em-dashes, reduced-motion safe.
import Link from "next/link";
import { Check, ArrowRight, PaperPlaneTilt, Robot } from "@phosphor-icons/react";
import { Seo } from "@/components/seo";
import {
  BRAND_NAME,
  BRAND_POSITIONING,
  BRAND_TAGLINE,
  BRAND_DESCRIPTION,
  BRAND_DOMAIN,
  SUPPORT_EMAIL,
} from "@/lib/brand";
import { Reveal } from "@/components/reveal";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Pricing } from "@/components/pricing";
import { PlanFinder } from "@/components/plan-finder";
import { FaqCta, FAQS } from "@/components/faq-cta";

const STEPS = [
  {
    n: "01",
    title: "Connect your channels",
    body: "Scan a QR code or log in with Meta to link WhatsApp Business, then add Instagram, Telegram, and Messenger. Every conversation lands in one inbox from minute one.",
  },
  {
    n: "02",
    title: "Build your bot",
    body: "Drag nodes to design flows: send messages, check conditions, call webhooks, or hand off to AI. Set tags, templates, and auto-replies with zero code.",
  },
  {
    n: "03",
    title: "Launch and grow",
    body: "Launch campaigns with Meta-approved templates, let the AI follow up on every reply, and watch delivery and conversions in the live campaign dashboard.",
  },
];

const TRIPTYCH = [
  {
    title: "One inbox, every channel",
    body: "WhatsApp, Instagram, Telegram, and Messenger land in a single shared inbox. Assign conversations, add tags, and take over from the AI anytime.",
    visual: "inbox" as const,
  },
  {
    title: "AI chatbot and flows",
    body: "Build chatbots on a drag-and-drop canvas, no code needed. AI agents answer, qualify leads, and take bookings around the clock.",
    visual: "bot" as const,
    anchor: true,
  },
  {
    title: "Marketing campaigns",
    body: "Create Meta-approved templates, send campaigns to your whole phonebook, and track every message from a live dashboard.",
    visual: "campaign" as const,
  },
];

const FEATURES = [
  {
    badge: "Multi-channel",
    title: "Connect WhatsApp your way",
    body: "Link via QR scan, Meta embed login, or manual API setup. Supports both QR-linked numbers and the Meta Business API from one dashboard.",
    items: ["QR code connect", "Meta embed login", "REST API access"],
  },
  {
    badge: "No-code",
    title: "Automation flows and chatbots",
    body: "Build chatbots and automation flows with a drag-and-drop builder. Trigger actions, route conversations, and respond instantly.",
    items: ["Visual flow builder", "WhatsApp chatbot", "Webhook triggers"],
  },
  {
    badge: "Campaigns",
    title: "Campaign management",
    body: "Create Meta-approved templates, send campaigns to your phonebook, and track every message from a live campaign dashboard.",
    items: ["Meta template builder", "Campaign automation", "Campaign analytics"],
  },
  {
    badge: "AI · Premium",
    title: "AI WhatsApp calling",
    body: "Deploy an AI voice agent that handles WhatsApp calls 24/7. Build call flows, review call logs, and qualify leads automatically.",
    items: ["AI call flow builder", "Live call logs", "Auto lead qualify"],
  },
  {
    badge: "Developer",
    title: "Webhooks and REST API",
    body: "Integrate ZeeZee with any external tool. Automate routing logic, sync data, and monitor every event in real time.",
    items: ["Webhook automation", "Conversational API", "Template API"],
  },
  {
    badge: "Team",
    title: "Inbox, agents and tasks",
    body: "Manage your entire support team from one unified inbox. Assign conversations, track tasks, and monitor performance.",
    items: ["Unified inbox", "Agent task management", "Chat widget embed"],
  },
  {
    badge: "Lead capture",
    title: "WhatsApp forms",
    body: "Create and send forms to collect leads, feedback, onboarding details, or support requests directly inside the chat.",
    items: ["Form builder", "Meta sync", "Submission tracking"],
  },
  {
    badge: "AI",
    title: "AI assistant and flow builder",
    body: "Generate replies, translate messages, suggest responses, and create automation flows from natural-language prompts.",
    items: ["AI replies", "AI-generated flows", "Translation tools"],
  },
  {
    badge: "Integrations",
    title: "Google, SMTP and data integrations",
    body: "Connect Google Sheets, Calendar, Drive, Docs, SMTP, MySQL, and external APIs directly inside your automation workflows.",
    items: ["Google services", "SMTP email", "Database queries"],
  },
];

const STATS = [
  { v: "5", l: "Channels connected" },
  { v: "24/7", l: "AI automation" },
  { v: "99.9%", l: "Uptime SLA" },
  { v: "<1s", l: "Message delivery" },
];

const PRINCIPLE = ["Connect.", "Automate.", "Engage.", "Grow."];
const PRINCIPLE_POINTS = ["One inbox for 5 channels", "No-code flow builder", "Meta-approved templates", "24/7 AI agents"];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND_NAME,
    description: BRAND_DESCRIPTION,
    logo: "/icon.svg",
    slogan: BRAND_POSITIONING,
    url: `https://${BRAND_DOMAIN}`,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND_NAME,
    inLanguage: "en-US",
    url: `https://${BRAND_DOMAIN}`,
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: BRAND_NAME,
    alternateName: BRAND_TAGLINE,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: BRAND_DESCRIPTION,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Home() {
  return (
    <>
      <Seo description={BRAND_DESCRIPTION} path="/" jsonLd={jsonLd} />
      <main className="w-full max-w-full overflow-x-hidden bg-[#FAFAF8] text-slate-900">
        <Hero />
        <Channels />
        <Triptych />
        <Platform />
        <HowItWorks />
        <Pricing />
        <PlanFinder />
        <Principle />
        <FaqCta />
        <Footer />
      </main>
    </>
  );
}

/* ------------------------------- Navbar ------------------------------- */

function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-transparent">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-12 lg:px-20">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-700 text-white">
            <PaperPlaneTilt size={18} weight="fill" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">{BRAND_NAME}</span>
        </Link>
        <div className="hidden items-center gap-8 text-sm text-slate-500 md:flex">
          <a href="#features" className="hover:text-slate-900">Features</a>
          <a href="#platform" className="hover:text-slate-900">Platform</a>
          <a href="#pricing" className="hover:text-slate-900">Pricing</a>
          <a href="#faq" className="hover:text-slate-900">FAQ</a>
        </div>
        <a href="#pricing" className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800">
          Get started free <ArrowRight size={14} weight="bold" />
        </a>
      </nav>
    </header>
  );
}

/* -------------------------------- Hero -------------------------------- */
/* Light hero: badge, headline with italic emphasis, subheadline, primary +
   ghost CTA, capability stats, coded dashboard preview (frosted glass) on a
   soft green mesh backdrop. */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Decorative animated backdrop (seamless GIF loop) over a static mesh
          fallback; hidden under prefers-reduced-motion. */}
      <div
        className="absolute inset-0 z-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 8%, #dcfce7 0%, transparent 70%)," +
            "radial-gradient(ellipse 50% 45% at 85% 15%, #d1fae5 0%, transparent 70%)," +
            "radial-gradient(ellipse 70% 60% at 50% 100%, #f0fdf4 0%, transparent 80%)",
        }}
      />
      {/* Vendored hero background video (atmospheric, muted autoplay loop).
          Poster + preload=metadata keep the LCP paint off the video: the
          gradient poster shows instantly, the mp4 streams after. */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/hero-poster.svg"
        className="hero-motion parallax-backdrop absolute inset-0 z-0 h-full w-full object-cover"
        aria-hidden="true"
      >
        <source
          src="/hero.mp4"
          type="video/mp4"
        />
      </video>
      <div
        className="absolute inset-0 z-10"
        aria-hidden="true"
        style={{ background: "linear-gradient(to bottom, rgba(250,250,248,0.45), rgba(250,250,248,0.3) 60%, rgba(250,250,248,0.7))" }}
      />

      <div className="relative z-40">
        <Navbar />
      </div>

      <div className="relative z-20 flex flex-col items-center px-6 pb-16 pt-8 text-center md:px-12 md:pt-12">
        <div className="flex flex-col items-center">
          <span className="animate-fade-rise inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-4 py-1.5 text-sm text-slate-600 backdrop-blur">
            <Check size={14} weight="bold" className="text-green-700" /> {BRAND_POSITIONING}
          </span>

          <h1 className="animate-fade-rise-delay mt-6 max-w-3xl font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-slate-900 md:text-6xl">
            Run marketing campaigns, deploy AI chatbots, and answer every customer from{" "}
            <em className="font-display italic text-green-700">one omnichannel inbox</em>.
          </h1>

          <p className="animate-fade-rise-delay-2 mt-5 max-w-[650px] text-base leading-relaxed text-slate-600 md:text-lg">
            {BRAND_NAME} is the all-in-one omnichannel CRM and automation platform:
            WhatsApp, Instagram, Telegram, and Messenger campaigns, chatbot flows,
            and a shared inbox, with no code needed.
          </p>

          <div className="animate-fade-rise-delay-2 mt-7 flex flex-wrap items-center justify-center gap-3">
            <a href="#pricing" className="group-cta inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-slate-800">
              Get started free <ArrowRight size={15} weight="bold" className="cta-arrow" />
            </a>
            <a href="#how-it-works" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-6 py-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 backdrop-blur">
              See how it works
            </a>
          </div>

          {/* Capability stats (product facts, not vanity numbers). */}
          <div className="animate-fade-rise-delay-2 mt-10 flex w-full max-w-3xl flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {STATS.map((s) => (
              <div key={s.l} className="flex flex-col items-center">
                <span className="font-display text-2xl font-extrabold tracking-tight text-green-700">{s.v}</span>
                <span className="font-mono-data text-[10px] uppercase tracking-[0.14em] text-slate-500">{s.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Coded dashboard preview on the hero, drifting on its own plane. */}
        <div className="animate-fade-rise-delay-2 mt-10 w-full max-w-5xl">
          <div className="parallax-float">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Channels ------------------------------ */

function Channels() {
  const channels = [
    { name: "WhatsApp", icon: "WhatsApp Business messaging, QR or Cloud API" },
    { name: "Instagram", icon: "DMs and comments into the same inbox" },
    { name: "Telegram", icon: "Bots and campaigns for groups and channels" },
    { name: "Messenger", icon: "Meta page messages, unified threads" },
    { name: "Website chat", icon: "Embeddable widget for your site" },
  ];
  return (
    <section className="border-y border-slate-100 bg-white/60 py-7">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 text-center">
        <span className="font-mono-data text-xs font-medium uppercase tracking-[0.14em] text-slate-500">Connected channels</span>
        {channels.map((c) => (
          <span key={c.name} title={c.icon} className="text-sm font-medium text-slate-500">{c.name}</span>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ Triptych ------------------------------ */
/* Three peer feature cards, light theme, soft green-tinted borders, warm
   shadows. Centre card is the product anchor. CSS visuals (no canvas). */

function Triptych() {
  return (
    <section id="features" className="bg-[#F4FBF7] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <h2 className="sr-only">Features</h2>
        {/* One reveal for the whole row: the three cards always enter aligned. */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-stretch">
            {TRIPTYCH.map((card) => (
              <article
                className={
                  "relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-7 shadow-[0_25px_60px_-24px_rgba(20,26,23,0.12)] " +
                  (card.anchor
                    ? "border-green-200 ring-2 ring-green-700/20 shadow-[0_30px_70px_-24px_rgba(21,128,61,0.25)]"
                    : "border-slate-200")
                }
              >
                <TriptychVisual kind={card.visual} />
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-slate-900">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.body}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function TriptychVisual({ kind }: { kind: "inbox" | "bot" | "campaign" }) {
  // Consistent min-height across all three so the titles sit at the
  // same y. Decorative illustrations only: hidden from the accessibility tree.
  const wrap = "flex h-32 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-4 select-none pointer-events-none";
  if (kind === "inbox") {
    return (
      <div className={wrap + " flex-col items-stretch justify-center gap-2"} aria-hidden="true">
        <div className="ml-auto w-2/3 rounded-2xl rounded-[1rem_1rem_1rem_0.25rem] bg-slate-200 px-3 py-2 text-[10px] text-slate-700">Do you deliver on Saturday?</div>
        <div className="mr-auto w-2/3 rounded-2xl rounded-[1rem_1rem_0.25rem_1rem] bg-green-100 px-3 py-2 text-[10px] text-green-800">Yes, before noon. Want me to reserve one?</div>
        <div className="ml-auto w-1/2 rounded-2xl rounded-[1rem_1rem_1rem_0.25rem] bg-slate-200 px-3 py-2 text-[10px] text-slate-700">Yes, 2 please</div>
      </div>
    );
  }
  if (kind === "bot") {
    return (
      <div className={wrap} aria-hidden="true">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-600 text-white">
            <Robot size={20} weight="fill" />
          </span>
          <div>
            <p className="text-xs font-semibold text-slate-900">ZeeZee AI agent</p>
            <p className="text-[10px] font-medium text-green-700">Flows active 24/7</p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={wrap + " flex-col justify-center gap-2.5"} aria-hidden="true">
      {[
        { l: "Sent", s: "10,000", c: "bg-green-100 text-green-700" },
        { l: "Delivered", s: "98.2%", c: "bg-green-100 text-green-700" },
        { l: "Replied", s: "4.1%", c: "bg-amber-100 text-amber-700" },
      ].map((r) => (
        <div key={r.l} className="flex w-full items-center justify-between gap-3">
          <span className="text-[11px] text-slate-600">{r.l}</span>
          <span className={"rounded-full px-2.5 py-0.5 text-[10px] font-semibold " + r.c}>{r.s}</span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------ Platform ------------------------------ */
/* Full feature grid: every capability of the product, one card each,
   with a category badge in mono data font. */

function Platform() {
  return (
    <section id="platform" className="mx-auto max-w-6xl px-6 py-24 md:px-12 md:py-32">
      <Reveal>
        <p className="font-mono-data text-xs font-medium uppercase tracking-[0.2em] text-green-700">One platform, every feature</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl">
          Everything you need to automate, engage, and grow.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
          From connecting WhatsApp to deploying AI call agents: ZeeZee gives your team
          every tool for omnichannel marketing in a single dashboard.
        </p>
      </Reveal>
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 90}>
            <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_25px_60px_-30px_rgba(20,26,23,0.1)]">
              <span className="font-mono-data text-[10px] font-semibold uppercase tracking-[0.14em] text-green-700">
                {f.badge}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.body}</p>
              <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                {f.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-[13px] text-slate-600">
                    <Check size={13} weight="bold" className="shrink-0 text-green-700" /> {it}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------- HowItWorks ---------------------------- */

function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-slate-100 bg-white/60 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <Reveal>
          <p className="font-mono-data text-xs font-medium uppercase tracking-[0.2em] text-green-700">How it works</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl">
            From empty inbox to running campaigns, three steps.
          </h2>
        </Reveal>
        <div className="mt-14 divide-y divide-slate-100 border-t border-slate-100">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <div className="grid gap-5 py-8 md:grid-cols-[auto_1fr] md:gap-12 md:py-10">
                <p aria-hidden="true" className="font-display text-4xl font-extrabold tracking-tight text-green-700/25">{s.n}</p>
                <div className="max-w-xl">
                  <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">{s.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-600 md:text-lg">{s.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Principle ----------------------------- */
/* One green color-block. Native CSS scrub on the headline words. */

function Principle() {
  return (
    <section id="principle" className="bg-green-700 py-24 text-white md:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-12">
        <h2 className="font-display font-extrabold leading-[1.1] tracking-tight" style={{ fontSize: "clamp(2.25rem, 6vw, 5rem)" }}>
          {PRINCIPLE.map((w) => (
            <span key={w} className="scrub-word inline-block">
              {w}&nbsp;
            </span>
          ))}
        </h2>
        <Reveal>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-white/95 md:text-lg">
            ZeeZee puts your campaigns, bots, and team in one workspace, so every
            conversation moves your business forward.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white">
            {PRINCIPLE_POINTS.map((p) => (
              <span key={p} className="inline-flex items-center gap-2">
                <Check size={15} weight="bold" className="text-white" /> {p}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------- Footer ------------------------------- */

function Footer() {
  return (
    <footer className="bg-[#fafafa] pt-20 pb-5 md:pt-24">
      <div className="mx-auto max-w-[1100px] w-full px-5">
        <div className="mb-[50px] grid gap-10 md:grid-cols-[2fr_1fr_1fr_2fr] max-[900px]:grid-cols-2 max-[480px]:grid-cols-1">
          {/* Logo */}
          <div>
            <Link href="/" className="mb-[15px] flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-700 text-white">
                <PaperPlaneTilt size={18} weight="fill" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight">{BRAND_NAME}</span>
            </Link>
            <p className="max-w-[220px] text-[0.85rem] leading-[1.6] text-[#6b7280]">
              The all-in-one omnichannel CRM platform for modern businesses.
              Automate, engage, and grow on {BRAND_DOMAIN}.
            </p>
          </div>
          {/* Navigation */}
          <FooterCol
            title="Navigation"
            links={[
              { label: "Features", href: "#features" },
              { label: "Platform", href: "#platform" },
              { label: "Pricing", href: "#pricing" },
              { label: "Plan finder", href: "#cost" },
              { label: "FAQ", href: "#faq" },
            ]}
          />
          {/* Contact */}
          <FooterCol
            title="Contact"
            links={[
              { label: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
              { label: BRAND_DOMAIN, href: `https://${BRAND_DOMAIN}` },
            ]}
          />
          {/* Start CTA */}
          <div>
            <p className="mb-5 text-[0.95rem] font-semibold text-neutral-900">Start today</p>
            <p className="mb-[15px] text-[0.85rem] text-[#6b7280]">
              Connect your channels, build your first flow, and send a campaign today.
            </p>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 bg-neutral-900 text-white font-semibold text-[0.9rem] transition-all duration-200 hover:-translate-y-0.5"
              style={{ padding: "12px 28px", borderRadius: "10px", boxShadow: "0 12px 24px rgba(0,0,0,0.4)" }}
            >
              Get started free <ArrowRight size={14} weight="bold" />
            </a>
          </div>
        </div>
        <div className="flex justify-between border-t border-[#f0f0f0] pt-[25px] pb-[10px] text-[0.85rem] text-[#6b7280] max-[480px]:flex-col max-[480px]:gap-[15px] max-[480px]:items-center">
          <p>All rights reserved. &copy; {new Date().getFullYear()} {BRAND_NAME}.</p>
          <p className="flex gap-5">
            <Link href="/terms" className="transition-colors duration-200 hover:text-neutral-900">Terms of Service</Link>
            <Link href="/privacy" className="transition-colors duration-200 hover:text-neutral-900">Privacy Policy</Link>
            <Link href="/refunds" className="transition-colors duration-200 hover:text-neutral-900">Refund Policy</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="mb-5 text-[0.95rem] font-semibold text-neutral-900">{title}</p>
      <ul>
        {links.map((l) => (
          <li key={l.label} className="mb-3">
            <Link href={l.href} className="text-[0.85rem] text-[#6b7280] no-underline transition-colors duration-200 hover:text-neutral-900">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
