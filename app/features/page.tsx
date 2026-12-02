import type { Metadata } from "next";
import Link from "next/link";
import { BottomCta } from "@/components/BottomCta";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { catalogFeatures } from "@/lib/feature-catalog";
import { featureGroups, getFeature } from "@/lib/features";

export const metadata: Metadata = {
  title: "Features",
  description: "Explore Northstar capabilities for projects, communication, knowledge, and time.",
};

const directoryFaqs = [
  { question: "Do I need to use every feature at once?", answer: "No. Begin with one useful habit, such as a shared task list or project brief. Add other capabilities when they answer a real need for your team." },
  { question: "Are features connected to the same work?", answer: "Yes. The aim is one connected body of work with different ways to plan, discuss, understand, and schedule it—not a collection of separate mini-apps." },
  { question: "How should I choose a starting point?", answer: "Choose the group that matches your current source of friction. Projects helps with delivery, Communication with alignment, Knowledge with shared understanding, and Time with rhythm." },
];

export default function FeaturesPage() {
  return (
    <main id="main-content" className="flex-1 overflow-clip">
      <PageHero
        eyebrow="The Northstar toolkit"
        title="Everything your work needs. Nothing it has to work around."
        description="Explore 22 core capabilities and a catalog of smaller details across four connected areas. Start with what would make today clearer, then shape a workspace that grows with your team."
        primaryLabel="Get started"
        primaryHref="/signup"
        secondaryLabel="Explore projects"
        secondaryHref="#projects"
      />

      <div data-feature-directory className="divide-y divide-ink/10">
        {featureGroups.map((group, groupIndex) => (
          <section key={group.id} id={group.id} data-feature-group={group.id} className={groupIndex % 2 === 0 ? "bg-white/40" : "bg-paper"} aria-labelledby={`${group.id}-title`}>
            <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
              <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">{String(groupIndex + 1).padStart(2, "0")} · {group.slugs.length} capabilities</p>
                  <h2 id={`${group.id}-title`} className="mt-4 font-display text-4xl">{group.name}</h2>
                </div>
                <div><h3 className="font-display text-3xl leading-tight">{group.title}</h3><p className="mt-4 max-w-2xl text-sm leading-7 text-ink/55">{group.description}</p></div>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.slugs.map((slug) => {
                  const feature = getFeature(slug)!;
                  return (
                    <Link key={slug} data-feature-card={slug} href={`/features/${slug}`} className="group flex min-h-44 flex-col rounded-2xl border border-ink/10 bg-white p-5 transition-colors duration-200 hover:border-moss/40 hover:bg-sage/30">
                      <span className="text-lg font-black">{feature.name}</span>
                      <span className="mt-2 text-sm leading-6 text-ink/55">{feature.tagline}</span>
                      <span className="mt-auto pt-5 text-xs font-bold text-moss">Explore {feature.name.toLowerCase()} <span className="inline-block transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span></span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>

      <section data-feature-catalog className="border-y border-ink/10 bg-white/45" aria-labelledby="catalog-title">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">The smaller details</p>
            <h2 id="catalog-title" className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Small capabilities. Meaningful leverage.</h2>
            <p className="mt-5 text-base leading-7 text-ink/55">Add precision where your process needs it. Each of these details extends a core Northstar feature without demanding a whole new way of working.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {catalogFeatures.map((entry) => {
              const parent = getFeature(entry.parentSlug)!;
              return (
                <Link key={entry.slug} data-catalog-card={entry.slug} href={`/features/${entry.slug}`} className="group flex min-h-48 flex-col rounded-2xl border border-ink/10 bg-white p-5 transition-colors duration-200 hover:border-moss/40 hover:bg-sage/30">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-moss">Extends {parent.name}</span>
                  <span className="mt-3 text-lg font-black">{entry.name}</span>
                  <span className="mt-2 text-sm leading-6 text-ink/55">{entry.summary}</span>
                  <span className="mt-auto pt-4 text-xs font-bold text-moss">Learn more <span className="inline-block transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <FaqList title="Find your way into the toolkit." faqs={directoryFaqs} />
      <BottomCta
        title="Start with one corner of your work."
        description="Choose the capability that would make the biggest difference today and let a clearer workspace grow from there."
        secondaryLabel="Compare plans"
        secondaryHref="/pricing"
      />
    </main>
  );
}
