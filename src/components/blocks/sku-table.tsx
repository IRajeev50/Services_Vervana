import type { Category } from "@/content/supply";

/**
 * One category's SKUs. Real table ≥768px; stacked cards below.
 * TODO: add per-SKU pack sizes and grade notes once confirmed; until then the
 * columns state the general rule from the brief.
 */
export function SkuTable({ category }: { category: Category }) {
  return (
    <>
      <div className="hidden overflow-hidden rounded-[8px] border border-line bg-surface md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{category.name}: SKUs, grades and pack format</caption>
          <thead className="bg-surface-2">
            <tr>
              <th scope="col" className="w-16 px-6 py-3 mono font-medium text-ink-2">#</th>
              <th scope="col" className="px-6 py-3 mono font-medium text-ink-2">SKU</th>
              <th scope="col" className="px-6 py-3 mono font-medium text-ink-2">Grades</th>
              <th scope="col" className="px-6 py-3 mono font-medium text-ink-2">Pack</th>
            </tr>
          </thead>
          <tbody>
            {category.skus.map((sku, i) => (
              <tr key={sku} className="border-t border-line transition-colors hover:bg-surface-2">
                <td className="tabular px-6 py-3 text-ink-2">{i + 1}</td>
                <th scope="row" className="px-6 py-3 font-medium">{sku}</th>
                <td className="px-6 py-3 text-ink/85">A / B, per your spec</td>
                <td className="px-6 py-3 text-ink/85">Your platform format</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="grid gap-3 md:hidden">
        {category.skus.map((sku) => (
          <li key={sku} className="card px-5 py-4">
            <p className="font-medium">{sku}</p>
            <dl className="mt-2 grid grid-cols-2 gap-2 text-small">
              <div>
                <dt className="text-ink-2">Grades</dt>
                <dd>A / B, per your spec</dd>
              </div>
              <div>
                <dt className="text-ink-2">Pack</dt>
                <dd>Your platform format</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
