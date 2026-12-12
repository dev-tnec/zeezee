# ZeeZee — landing page

Marketing site for ZeeZee, an all-in-one omnichannel CRM and automation
platform (WhatsApp, Instagram, Telegram, Messenger): marketing campaigns, AI
chatbots and flows, shared team inbox, AI voice calls, webhooks and
integrations.

Built as a single Next.js app (Pages Router, TypeScript, Tailwind CSS) in the
visual language of the CSQ landing: light `#FAFAF8` theme, green-700 accent,
Plus Jakarta Sans display type, animated hero backdrop, frosted dashboard
preview, scroll reveals and a CSS scroll-driven principle block.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm start
```

## Checks

```bash
npm run check:plan # asserts the plan-recommendation logic
```

## Environment

| Variable              | Purpose                                        | Default              |
| --------------------- | ---------------------------------------------- | -------------------- |
| `NEXT_PUBLIC_SITE_URL`| Public origin for canonical/OG URLs, sitemap   | `https://zeezee-polar.onrender.com` |

## Structure

```
src/
  components/       Seo, Reveal, DashboardPreview, Pricing, PlanFinder, FaqCta
  lib/              brand, plans (pricing + recommendation logic), cn, site-url
  pages/            index, 404, robots.txt, sitemap.xml, _app, _document
  styles/           globals.css (theme vars + landing animations)
public/             icon.svg, og.svg, hero.mp4, hero-poster.svg
scripts/            self-check-plan.ts
```

Pricing and the plan finder read from `src/lib/plans.ts`, so changing a plan
price or limit updates both sections in one place.
