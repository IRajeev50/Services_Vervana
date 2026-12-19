import type { Category } from "@/content/supply";

/**
 * One category's SKUs. Real table ≥768px; stacked cards below.
 * TODO: add per-SKU pack sizes and grade notes once confirmed; until then the
 * columns state the general rule from the brief.
 */
export function SkuTable({ category }: { category: Category }) {
  return (
    <>
      <div className="hidden overflow-hidden rounded-[var(--radius)] border border-line bg-white md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{category.name}: SKUs, grades and pack format</caption>
          <thead className="bg-sand">
            <tr>
              <th scope="col" className="w-16 px-6 py-3 text-sm font-semibold">#</th>
              <th scope="col" className="px-6 py-3 text-sm font-semibold">SKU</th>
              <th scope="col" className="px-6 py-3 text-sm font-semibold">Grades</th>
              <th scope="col" className="px-6 py-3 text-sm font-semibold">Pack</th>
            </tr>
          </thead>
          <tbody>
            {category.skus.map((sku, i) => (
              <tr key={sku} className="border-t border-line transition-colors hover:bg-sand">
                <td className="tabular px-6 py-3 text-muted">{i + 1}</td>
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
            <dl className="mt-2 grid grid-cols-2 gap-2 text-sm">
              <div>
                <dt className="text-muted">Grades</dt>
                <dd>A / B, per your spec</dd>
              </div>
              <div>
                <dt className="text-muted">Pack</dt>
                <dd>Your platform format</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
