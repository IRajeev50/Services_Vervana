import { SITE } from "@/content/site";
import { CATEGORIES } from "@/content/supply";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: `${SITE.url}/logo.svg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi NCR",
      addressCountry: "IN",
    },
    areaServed: ["Delhi NCR", "Varanasi", "Lucknow"],
    // TODO: add official profile URLs (e.g. LinkedIn) to sameAs when available.
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${SITE.name} Services`,
    url: SITE.url,
  };
}

export function supplyItemListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Fresh fruit and vegetable categories supplied by Vervana",
    itemListElement: CATEGORIES.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: `${SITE.url}/supply#${c.id}`,
    })),
  };
}

/** Serialise safely for a <script type="application/ld+json"> tag. */
export function ldString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
