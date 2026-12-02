import { comparisonRows, plans, type ComparisonValue } from "@/lib/pricing";

function Value({ value }: { value: ComparisonValue }) {
  if (value === true) return <span className="font-bold text-moss"><span aria-hidden="true">✓</span><span className="sr-only">Included</span></span>;
  if (value === false) return <span><span aria-hidden="true" className="text-ink/25">—</span><span className="sr-only">Not included</span></span>;
  return <>{value}</>;
}

export function ComparisonTable() {
  return (
    <section className="bg-white/45" aria-labelledby="comparison-title">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">Compare the details</p>
        <h2 id="comparison-title" className="mt-4 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">The right amount of workspace. Nothing hidden in the fine print.</h2>

        <div className="mt-10 hidden overflow-hidden rounded-2xl border border-ink/10 bg-white md:block">
          <table className="w-full table-fixed border-collapse text-left text-xs lg:text-sm">
            <caption className="sr-only">Feature comparison for Northstar Free, Core, Business, Enterprise, and Max plans</caption>
            <thead>
              <tr className="bg-paper">
                <th scope="col" className="w-[22%] p-4 font-bold lg:p-5">Feature</th>
                {plans.map((plan) => <th key={plan.id} scope="col" className="p-4 font-black lg:p-5">{plan.name}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {comparisonRows.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="p-4 font-semibold lg:p-5">{row.label}</th>
                  {row.values.map((value, index) => <td key={`${row.label}-${plans[index].id}`} className="p-4 text-center text-ink/60 lg:p-5"><Value value={value} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 space-y-5 md:hidden">
          {plans.map((plan, planIndex) => (
            <article key={plan.id} className="rounded-2xl border border-ink/10 bg-white p-5">
              <h3 className="text-xl font-black">{plan.name}</h3>
              <dl className="mt-4 divide-y divide-ink/10">
                {comparisonRows.map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-5 py-3 text-sm">
                    <dt className="font-semibold text-ink/65">{row.label}</dt>
                    <dd className="max-w-[45%] text-right font-semibold"><Value value={row.values[planIndex]} /></dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
