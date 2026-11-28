/**
 * Single source of truth for site details used by metadata, JSON-LD,
 * robots, sitemap, manifest, llms.txt and the FAQ section.
 */

/** Set NEXT_PUBLIC_SITE_URL to the live domain (no trailing slash). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.festrax.com").replace(/\/$/, "");

export const SITE = {
  name: "Festrax",
  parent: "Seltrax",
  tagline: "Smart Marquee Management",
  title: "Festrax · Marquee and wedding hall management software",
  description:
    "Festrax is the management system for marquees and wedding halls in Pakistan: bookings, calendar, advances and payments, catering, staff, invoices in English and Urdu, records and your own hall website.",
  shortDescription: "Bookings, payments and records for your marquee or wedding hall, all in one place.",
  locale: "en_PK",
  themeColor: "#7A1F3D",
  backgroundColor: "#FBF7F0",
  price: { amount: 6999, currency: "PKR", display: "Rs 6,999 per venue, per month" },
  trialDays: 14,
  keywords: [
    "marquee management software",
    "wedding hall management system",
    "shaadi hall booking software",
    "banquet hall software Pakistan",
    "hall booking system",
    "event venue management software",
    "marquee booking app",
    "wedding hall software Lahore",
    "wedding hall software Karachi",
    "wedding hall software Islamabad",
    "Urdu invoice software",
    "advance payment tracking",
  ],
} as const;

export const FEATURES = [
  {
    name: "Booking calendar",
    detail: "Every hall and every date at a glance. Hold, confirm or cancel bookings, with no double bookings.",
  },
  {
    name: "Advances and payments",
    detail:
      "Advances, instalments and balances per booking, by cash, bank transfer, JazzCash or Easypaisa, with due-date reminders.",
  },
  {
    name: "Catering and menus",
    detail: "Menu packages with per-head prices, and final guest counts sent to the kitchen.",
  },
  { name: "Staff management", detail: "Rosters for waiters, cooks and decorators, with attendance and wages." },
  {
    name: "Invoices and receipts",
    detail: "Branded invoices and receipts in English or Urdu, printed or sent on WhatsApp.",
  },
  {
    name: "Reports and records",
    detail: "Daily cash book, monthly income, pending balances and best-selling packages, exportable to Excel or PDF.",
  },
  {
    name: "Hall website",
    detail: "A website for your hall on your own domain, with live availability and enquiries that arrive in Festrax.",
  },
  {
    name: "WhatsApp booking assistant",
    detail: "Optional. Replies to WhatsApp enquiries with availability and package prices.",
  },
] as const;

export const FAQS = [
  {
    q: "Can I bring in my old bookings from a diary or Excel?",
    a: "Yes. Send us your Excel sheet or photos of your diary pages and our team will enter your upcoming bookings and advances for you during setup.",
  },
  {
    q: "Does it handle advances and instalments?",
    a: "Yes. Record as many payments as you like against each booking, by cash, bank transfer, JazzCash or Easypaisa. Festrax keeps the balance up to date and shows what's due each week.",
  },
  {
    q: "Can invoices and receipts be in Urdu?",
    a: "Yes. Every invoice and receipt can be printed or sent on WhatsApp in English or Urdu, with your hall's name, logo and terms.",
  },
  {
    q: "Can my manager and staff have their own logins?",
    a: "Yes. Give each person their own login and choose what they can see. For example, a manager can take bookings without seeing your monthly income.",
  },
  {
    q: "What is the WhatsApp booking assistant?",
    a: "Included in your plan, and optional. It replies to enquiries on your WhatsApp number with availability and package prices, and passes serious enquiries to you. You can switch it off at any time.",
  },
  {
    q: "Can I connect my own domain to my hall website?",
    a: "Yes. If you already own a domain like yourhall.pk, point it to Festrax with a simple DNS setting and we will guide you through it on WhatsApp. If you don't have one yet, your website goes live straight away on a free yourhall.festrax.pk address, and secure HTTPS is included either way.",
  },
  {
    q: "Is my data safe?",
    a: "Your data is encrypted, backed up daily and never shared with other venues. You can export everything at any time, and it's deleted if you leave.",
  },
] as const;
