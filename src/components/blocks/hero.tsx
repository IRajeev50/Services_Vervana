
const PROOF = [
  { label: "Indent", value: "~1:00 AM, SKU-wise" },
  { label: "Sourcing", value: "Azadpur and growing regions" },
  { label: "Dispatch", value: "Same day, to your CPC" },
  { label: "Payment", value: "~7 days, against GRN" },
];

/** The four facts a buyer checks first, as a hairline row under the hero. */
export function ProofRow() {
  return (
    <div className="border-y border-line">
      <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
        {PROOF.map((p, i) => (
          <div
            key={p.label}
            className={`py-6 ${i % 2 === 1 ? "border-l border-line pl-6" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
          >
            <dt className="mono text-olive">{p.label}</dt>
            <dd className="mt-2 text-small text-ink">{p.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
