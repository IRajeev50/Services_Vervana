/** The daily line. Home page uses HOME_STEPS, /how-we-work uses DAILY_LINE. */

export type Step = { title: string; body: string; time?: string };

export const HOME_STEPS: Step[] = [
  { title: "Indent", body: "The day's indent lands at about 1 am, SKU-wise." },
  { title: "Sourcing", body: "We buy against it at Azadpur and from growing-region partners." },
  { title: "Grading", body: "Sorted by size, colour, firmness and defects." },
  { title: "Packing", body: "Your punnet, net or box, with UPC and best-before labels." },
  { title: "Dispatch", body: "Delivered to your collection centre or CPC the same day." },
  {
    title: "GRN and payment",
    body: "Your gate accepts, we invoice, payment follows in about a week.",
  },
];

export const DAILY_LINE: Step[] = [
  {
    time: "~1:00 AM",
    title: "Indent",
    body: "The platform shares the day's indent, SKU-wise and vendor-wise. It is a demand signal, not a commitment.",
  },
  {
    time: "3:00–8:00 AM",
    title: "Sourcing",
    body: "We buy against the indent at Azadpur and from growing-region partners. Stock is committed before the PO is confirmed — that is the risk we carry, not you.",
  },
  {
    time: "Morning",
    title: "Grading and packing",
    body: "Graded by size, colour, firmness and defects, then packed in your punnet, net or box with UPC and best-before labels.",
  },
  {
    time: "Afternoon",
    title: "Purchase order",
    body: "The PO arrives, and it can differ from the indent: lines cut, quantities moved. We adjust the plan, not the promise.",
  },
  {
    time: "Same day",
    title: "Dispatch and GRN",
    body: "Delivered to the collection centre or CPC named on the indent. Your team inspects at the gate; the accepted quantity becomes the GRN.",
  },
  {
    time: "~7 days",
    title: "Payment",
    body: "Invoice raised against the GRN. Payment advice and bank credit follow on the platform's cycle.",
  },
];

export const DOCS = [
  { title: "Indent", body: "What the platform expects to need." },
  { title: "PO", body: "What it formally orders. Lines can move between indent and PO." },
  { title: "GRN", body: "What your gate accepts. This is what we invoice." },
];

export const RISK_ROWS = [
  {
    situation: "Demand cut",
    happens: "A PO line is reduced or dropped",
    weDo: "Extra stock moves through our dump and cash channel; no charge to you",
  },
  {
    situation: "Quality cut",
    happens: "Your gate rejects grade or condition",
    weDo: "Debit note for the rejected quantity; only accepted stock is invoiced",
  },
  {
    situation: "Short supply",
    happens: "Pack quantities fall short",
    weDo: "Debit note issued; adjusted against the next indent or credited",
  },
];

export const PAPERWORK = [
  "PO reference",
  "GRN",
  "Tax invoice",
  "E-way bill where applicable",
  "Payment advice",
];

export const DELIVERY_POINTS = [
  {
    city: "Delhi",
    facility: "Mandi collection centre, Model Town",
    line: "Daily indent intake for NCR dark stores.",
  },
  { city: "Noida", facility: "CPC, Dadri", line: "Bulk and daily-indent deliveries." },
  { city: "Gurugram", facility: "CPC", line: "Bulk and daily-indent deliveries." },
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
    title: "Accepted at your gate",
    body: "Your GRN is the final word. Short supply goes on a debit note, not into an argument.",
    extra: "Your inspection decides the invoice. We plan for rejections instead of arguing about them.",
  },
];
