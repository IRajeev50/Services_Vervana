/**
 * Site-wide settings: navigation, footer, contact details and flags.
 * Edit the text between quotes. Keep commas and brackets as they are.
 */

export const SITE = {
  name: "Vervana",
  legalName: "Vervana Services Private Limited",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://services.vervana.in",
  location: "Delhi NCR, India",
  credentials: "GST-registered · FSSAI-registered · DPIIT-recognised",
};

/**
 * Contact details shown in the footer and on /contact.
 * Leave a value as "" to hide it on the site.
 */
export const CONTACT = {
  // TODO: confirm this inbox is live before launch (master plan §tech).
  email: "vervanaservices@gmail.com",
  // TODO: add the public phone number, e.g. "+91 98XXX XXXXX". Hidden while empty.
  phone: "",
  // TODO: confirm whether to show the registered address or the Delhi operating address.
  address: "Delhi NCR, India",
  responseTime: "Response time: within one working day",
};

/** WhatsApp number comes from NEXT_PUBLIC_WHATSAPP_NUMBER (digits only, with 91). */
export const WHATSAPP_TEXT =
  "Hi Vervana, I'd like to discuss a fresh produce supply requirement.";

export function whatsappUrl(): string | null {
  const n = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
  if (n.length < 10) return null; // placeholder or missing: hide WhatsApp links
  return `https://wa.me/${n}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;
}

export const NAV = [
  { href: "/how-we-work", label: "How we work" },
  { href: "/supply", label: "What we supply" },
  { href: "/quality", label: "Quality" },
  { href: "/partners", label: "Who we work with" },
  { href: "/sourcing", label: "Sourcing" },
  { href: "/about", label: "About" },
] as const;

export const PRIMARY_CTA = {
  href: "/contact",
  label: "Start a supply conversation",
};

/** Platforms shown under "Working with". Only these two are allowed. */
export const PLATFORMS = [
  // Official logo files, used with the owner's confirmation (20 Dec 2026). `scale` evens out
  // their visual size: Hyperpure's mark has a second line ("by Zomato") under the wordmark.
  { name: "Hyperpure by Zomato", logo: "/logos/hyperpure-official.png", width: 600, height: 168, scale: 1.6 },
  { name: "Zepto", logo: "/logos/zepto-official.svg", width: 87, height: 28, scale: 1 },
] as const;

/**
 * Optional "by the numbers" strip on the home page.
 * Set to true to show it.
 */
export const SHOW_STATS = false;

export const STATS: { value: number | string; label: string }[] = [
  { value: 36, label: "SKUs in range" },
  { value: 3, label: "cities supplied" },
];

export const COPYRIGHT_YEAR = 2026;

export const AUDIENCES = [
  {
    title: "Quick-commerce platforms",
    body: "Regular demand, platform-spec packs, delivery as per platform SOPs.",
    href: "/partners",
  },
  {
    title: "HoReCa and institutional kitchens",
    body: "Open for more, working with a few.",
    href: "/partners#horeca",
  },
  {
    title: "FPOs, FPCs and mandi traders",
    body: "Open for more, working with a few.",
    href: "/sourcing#partners",
  },
];
