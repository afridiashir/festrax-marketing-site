import { FAQS, FEATURES, SITE, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** llms.txt (https://llmstxt.org): a plain-text summary of the site for AI assistants. */
export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.name} (${SITE.tagline}) is management software for marquees, wedding halls and event venues in Pakistan. It keeps bookings, the hall calendar, advances and payments, catering menus, staff, invoices in English and Urdu, and records in one place, and can run a website for the hall on its own domain. ${SITE.name} is a product of ${SITE.parent}.`,
    "",
    "## Who it is for",
    "",
    "- Owners and managers of marquees, wedding halls, banquet halls and event lawns in Pakistan",
    "- Venues that take bookings for weddings (mehndi, barat, walima, nikah), dholkis and other events",
    "",
    "## Features",
    "",
    ...FEATURES.map((f) => `- **${f.name}:** ${f.detail}`),
    "",
    "## Pricing",
    "",
    `- One plan: ${SITE.price.display}, with every feature included.`,
    `- ${SITE.trialDays}-day free trial. No setup fee, free data import, cancel anytime.`,
    "- Prices exclude tax. Paying yearly gives two months free.",
    "",
    "## Frequently asked questions",
    "",
    ...FAQS.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Pages",
    "",
    `- [Home](${SITE_URL}/): overview of ${SITE.name}`,
    `- [Features](${SITE_URL}/#features): booking calendar, payments, catering, staff, invoices, reports`,
    `- [Payments](${SITE_URL}/#payments): advances, instalments, balances and receipts`,
    `- [Hall website](${SITE_URL}/#website): a website for your hall on your own domain`,
    `- [Pricing](${SITE_URL}/#pricing): ${SITE.price.display}`,
    `- [FAQ](${SITE_URL}/#faq): common questions from hall owners`,
    `- [Book a demo](${SITE_URL}/#demo): request a free 30-minute demo`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
