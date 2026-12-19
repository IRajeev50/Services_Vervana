import { RISK_ROWS } from "@/content/process";

/** Real table ≥768px; stacked definition-list cards below. */
export function RiskTable() {
  return (
    <>
      <div className="hidden overflow-hidden rounded-[var(--radius)] border border-line bg-white md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">When a line moves: situation, what happens, and what we do</caption>
          <thead className="bg-sand">
            <tr>
              <th scope="col" className="px-6 py-4 text-sm font-semibold">Situation</th>
              <th scope="col" className="px-6 py-4 text-sm font-semibold">What happens</th>
              <th scope="col" className="px-6 py-4 text-sm font-semibold">What we do</th>
            </tr>
          </thead>
          <tbody>
            {RISK_ROWS.map((r) => (
              <tr key={r.situation} className="border-t border-line transition-colors hover:bg-sand">
                <th scope="row" className="px-6 py-5 align-top font-semibold text-forest">{r.situation}</th>
                <td className="px-6 py-5 align-top text-ink/85">{r.happens}</td>
                <td className="px-6 py-5 align-top text-ink/85">{r.weDo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="grid gap-4 md:hidden">
        {RISK_ROWS.map((r) => (
          <li key={r.situation} className="card p-5">
            <h3 className="text-lg text-forest">{r.situation}</h3>
            <dl className="mt-3 space-y-3">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">What happens</dt>
                <dd className="mt-1">{r.happens}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">What we do</dt>
                <dd className="mt-1">{r.weDo}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
