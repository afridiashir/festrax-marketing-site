# Festrax marketing site

Marketing website for **Festrax: Smart Marquee Management**, a product of Seltrax.
Built with Next.js (App Router) and TypeScript. The page is fully static.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run format   # Prettier
```

## Structure

```
app/
  layout.tsx       fonts (next/font), metadata, theme-before-paint script
  page.tsx         assembles the sections in order
  globals.css      all styles and brand tokens (light and dark)
  icon.svg         favicon
components/
  Sprite.tsx       shared SVG icons, florals, ornament and mandala (<use href="#...">)
  Nav.tsx          sticky nav, theme toggle, mobile menu        (client)
  Hero.tsx         hero with marquee illustration
  Petals.tsx       falling petals in the hero                   (client)
  FeatureTicker.tsx, WhySwitch.tsx, Features.tsx, Payments.tsx,
  HowItWorks.tsx, Records.tsx, HallWebsite.tsx, Pricing.tsx,
  Faq.tsx, DemoCta.tsx, Footer.tsx
  DemoForm.tsx     demo request form with validation            (client)
  SiteEffects.tsx  scroll reveals, count-ups, scroll progress   (client)
public/
  festrax-mark.svg logo mark
legacy/            the original static HTML/CSS/JS version, kept for reference
```

## SEO

All SEO output reads from `lib/site.ts` (name, description, keywords, price, features, FAQ).

| URL | Source | What it is |
| --- | --- | --- |
| `/robots.txt` | `app/robots.ts` | Allows all crawlers, points to the sitemap |
| `/sitemap.xml` | `app/sitemap.ts` | Home page and llms.txt |
| `/llms.txt` | `app/llms.txt/route.ts` | Plain-text summary for AI assistants (llmstxt.org) |
| `/manifest.webmanifest` | `app/manifest.ts` | Web app manifest |
| `/opengraph-image`, `/twitter-image` | `app/opengraph-image.tsx` | 1200×630 share image |
| JSON-LD in the page | `components/JsonLd.tsx` | Organization, WebSite, SoftwareApplication (with the Rs 6,999 offer) and FAQPage |

Set `NEXT_PUBLIC_SITE_URL` to the live domain (see `.env.example`). It defaults to `https://www.festrax.com`. It must match the domain the site is served from after redirects (festrax.com redirects to www), otherwise share images fail to load in WhatsApp, Facebook and LinkedIn.
After launch, submit `/sitemap.xml` in Google Search Console.

## Before launch

- `components/DemoForm.tsx` does not send leads anywhere yet. Add an API route or
  CRM call where the `TODO` is.
- Replace the placeholder contact details in `components/Footer.tsx`
  (WhatsApp number, email) and the `#` links (Login, Privacy, Terms, social).
- `yourhall.festrax.pk` in the hall website section and FAQ is a placeholder domain.

## Deploy

Works on Vercel, Netlify or any Node host (`npm run build && npm run start`).
To connect your own domain on Vercel: Project → Settings → Domains → add the domain,
then add the DNS records it shows at your registrar.
