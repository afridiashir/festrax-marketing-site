import { FAQS, FEATURES, SITE, SITE_URL } from "@/lib/site";

/** Structured data for search engines: organisation, website, product and FAQ. */
export default function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE.name,
        url: SITE_URL,
        logo: `${SITE_URL}/festrax-mark.svg`,
        slogan: SITE.tagline,
        parentOrganization: { "@type": "Organization", name: SITE.parent },
        areaServed: { "@type": "Country", name: "Pakistan" },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE.name,
        description: SITE.shortDescription,
        inLanguage: "en-PK",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: SITE.name,
        url: SITE_URL,
        description: SITE.description,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Venue and event management",
        operatingSystem: "Web browser, Android, iOS",
        inLanguage: ["en", "ur"],
        featureList: FEATURES.map((f) => f.name),
        publisher: { "@id": `${SITE_URL}/#organization` },
        offers: {
          "@type": "Offer",
          price: SITE.price.amount,
          priceCurrency: SITE.price.currency,
          url: `${SITE_URL}/#pricing`,
          availability: "https://schema.org/InStock",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: SITE.price.amount,
            priceCurrency: SITE.price.currency,
            unitText: "MONTH",
            referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
          },
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; escape "<" so the script tag can't be closed early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
