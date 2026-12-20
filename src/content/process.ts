/** How supply works: demand, sourcing, quality inventory, supply. Home uses HOME_STEPS, /how-we-work uses DAILY_LINE. */

export type Step = { title: string; body: string; time?: string };

export const HOME_STEPS: Step[] = [
  { title: "Demand", body: "Regular demand comes in from the quick-commerce platforms we supply." },
  { title: "Sourcing", body: "We source against that demand, at Azadpur and from growing-region partners." },
  { title: "Quality inventory", body: "Graded, packed and held to each platform's quality norms." },
  { title: "Supply", body: "Delivered at the right time, to the right place, as per the platform's SOPs." },
];

/** How we work: the same four steps, with a little more detail. */
export const DAILY_LINE: Step[] = [
  {
    title: "Demand",
    body: "The quick-commerce platforms we work with send us regular demand. That demand sets what we buy.",
  },
  {
    title: "Sourcing",
    body: "We source against the demand, at Azadpur and from growing-region partners, so stock is bought for a buyer, not on a guess.",
  },
  {
    title: "Quality inventory",
    body: "Produce is graded and packed to each platform's norms, and held as quality inventory ready to go.",
  },
  {
    title: "Supply",
    body: "We supply at the right time, to the right place, following each platform's SOPs.",
  },
];

export const DELIVERY_REGIONS = [
  { city: "Delhi NCR", region: "National Capital Region", line: "Supplying now, as per platform SOPs." },
  { city: "Varanasi", region: "Uttar Pradesh", line: "Supplying now, as per platform SOPs." },
  { city: "Lucknow", region: "Uttar Pradesh", line: "Supplying now, as per platform SOPs." },
];

export const QUALITY_GATES = [
  {
    title: "Graded at source",
    body: "Size, colour, firmness and defect tolerance are checked before a crate is bought.",
    extra: "Buying is the first QC. A crate that fails here never enters our chain.",
  },
  {
    title: "Checked at pack",
    body: "Every pack is weighed, labelled and scanned before it leaves.",
    extra: "Weight, label, barcode and pack integrity are checked on every line.",
  },
  {
    title: "Delivered to SOP",
    body: "Supplied at the right time, to the right place, as per the platform's SOPs.",
    extra: "Your inspection at receiving is the final check, and it follows your SOP.",
  },
];
