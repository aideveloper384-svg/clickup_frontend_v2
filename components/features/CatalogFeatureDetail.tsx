import Link from "next/link";
import { BottomCta } from "@/components/BottomCta";
import { PageHero } from "@/components/PageHero";
import type { CatalogFeature } from "@/lib/feature-catalog";
import type { Feature } from "@/lib/features";

export function CatalogFeatureDetail({ entry, parent }: { entry: CatalogFeature; parent: Feature }) {
  return (
    <div data-catalog-entry={entry.slug}>
      <PageHero
        eyebrow={`${parent.name} · Northstar ${entry.name}`}
        title={entry.heroTitle}
        description={entry.paragraphs[0]}
        primaryLabel="Get started"
        primaryHref="/signup"
        secondaryLabel={`Explore ${parent.name}`}
        secondaryHref={`/features/${parent.slug}`}
      />
      <section className="border-y border-ink/10 bg-white/45" aria-labelledby="catalog-detail-title">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">A closer look</p>
            <h2 id="catalog-detail-title" className="mt-4 font-display text-4xl leading-tight sm:text-5xl">A small detail that can make a meaningful difference.</h2>
            <p data-catalog-paragraph className="mt-6 max-w-xl text-base leading-8 text-ink/60">{entry.paragraphs[1]}</p>
            <Link data-parent-link href={`/features/${parent.slug}`} className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-moss transition-colors duration-200 hover:text-ink">
              <span aria-hidden="true">←</span> Back to {parent.name}
            </Link>
          </div>
          <div className="rounded-3xl border border-ink/10 bg-white p-7 sm:p-8">
            <h3 className="font-display text-3xl">Put it to work.</h3>
            <ul data-catalog-bullets className="mt-6 space-y-5">
              {entry.bullets.map((bullet, index) => (
                <li key={bullet} className="flex items-start gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sage text-xs font-black text-moss">{String(index + 1).padStart(2, "0")}</span><p className="pt-1 text-sm font-semibold leading-6">{bullet}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <BottomCta
        title={`Make ${entry.name.toLowerCase()} part of your working rhythm.`}
        description={`Begin with ${parent.name.toLowerCase()}, then add this detail when it answers a real need in your team’s process.`}
        secondaryLabel="Explore all features"
        secondaryHref="/features"
      />
    </div>
  );
}
