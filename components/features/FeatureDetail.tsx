import Link from "next/link";
import { BottomCta } from "@/components/BottomCta";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { FeatureVisual } from "@/components/features/FeatureVisual";
import { getFeature, getFeatureGroup, type Feature } from "@/lib/features";

export function FeatureDetail({ feature }: { feature: Feature }) {
  const group = getFeatureGroup(feature.group);
  const related = feature.related.map((slug) => getFeature(slug)!);

  return (
    <>
      <div data-feature-hero data-feature-slug={feature.slug}>
        <PageHero
          eyebrow={`${group.name} · Northstar ${feature.name}`}
          title={feature.heroTitle}
          description={feature.heroDescription}
          primaryLabel="Get started"
          primaryHref="/signup"
          secondaryLabel={`Explore ${related[0].name}`}
          secondaryHref={`/features/${related[0].slug}`}
        >
          <FeatureVisual feature={feature} />
        </PageHero>
      </div>

      <section className="border-y border-ink/10 bg-white/45" aria-labelledby="capabilities-title">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">Designed around real work</p>
          <h2 id="capabilities-title" className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">Three ways {feature.name.toLowerCase()} makes the day clearer.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {feature.capabilities.map((capability, index) => (
              <article key={capability.title} data-capability-block className="rounded-3xl border border-ink/10 bg-white p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage text-xs font-black text-moss">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-xl font-bold">{capability.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/60">{capability.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">Less work about work</p>
          <h2 className="mt-4 font-display text-4xl leading-tight">A calmer alternative to…</h2>
          <ul data-replaces-list className="mt-7 space-y-4">
            {feature.replaces.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-white/60 p-4 text-sm font-semibold leading-6"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ember" aria-hidden="true" />{item}</li>
            ))}
          </ul>
        </div>
        <nav data-related-features aria-label="Related features" className="lg:pl-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">Keep exploring</p>
          <h2 className="mt-4 font-display text-4xl leading-tight">Good neighbors for {feature.name.toLowerCase()}.</h2>
          <div className="mt-7 space-y-4">
            {related.map((item) => (
              <Link key={item.slug} href={`/features/${item.slug}`} className="group block rounded-2xl border border-ink/10 bg-sage/35 p-5 transition-colors duration-200 hover:border-moss/40 hover:bg-sage/60">
                <span className="flex items-center justify-between gap-4 text-lg font-bold">{item.name}<span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span></span>
                <span className="mt-2 block text-sm text-ink/55">{item.tagline}</span>
              </Link>
            ))}
          </div>
        </nav>
      </section>

      <div className="bg-white/45"><FaqList title={`Questions about ${feature.name.toLowerCase()}.`} faqs={feature.faqs} /></div>
      <BottomCta title={feature.ctaTitle} description={feature.ctaDescription} secondaryLabel="Explore all features" secondaryHref="/features" />
    </>
  );
}
