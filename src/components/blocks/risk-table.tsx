import { RISK_ROWS } from "@/content/process";

/** Real table ≥768px; stacked definition-list cards below. */
export function RiskTable() {
  return (
    <>
      <div className="hidden overflow-hidden rounded-[8px] border border-line bg-surface md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">When a line moves: situation, what happens, and what we do</caption>
          <thead className="bg-surface-2">
            <tr>
              <th scope="col" className="px-6 py-4 mono font-medium text-ink-2">Situation</th>
              <th scope="col" className="px-6 py-4 mono font-medium text-ink-2">What happens</th>
              <th scope="col" className="px-6 py-4 mono font-medium text-ink-2">What we do</th>
            </tr>
          </thead>
          <tbody>
            {RISK_ROWS.map((r) => (
              <tr key={r.situation} className="border-t border-line transition-colors hover:bg-surface-2">
                <th scope="row" className="px-6 py-5 align-top font-medium text-ink">{r.situation}</th>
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
            <h3 className="text-lead text-ink">{r.situation}</h3>
            <dl className="mt-3 space-y-3">
              <div>
                <dt className="mono text-ink-2">What happens</dt>
                <dd className="mt-1">{r.happens}</dd>
              </div>
              <div>
                <dt className="mono text-ink-2">What we do</dt>
                <dd className="mt-1">{r.weDo}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
