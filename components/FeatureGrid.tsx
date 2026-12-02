type Feature = {
  title: string;
  description: string;
};

type FeatureGridProps = {
  eyebrow: string;
  title: string;
  features: Feature[];
};

export function FeatureGrid({ eyebrow, title, features }: FeatureGridProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">{eyebrow}</p>
        <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">{title}</h2>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {features.map((feature, index) => (
          <article key={feature.title} className="rounded-3xl border border-ink/10 bg-white/65 p-7 transition-colors duration-200 hover:border-moss/40">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage text-sm font-black text-moss" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 text-xl font-bold">{feature.title}</h3>
            <p className="mt-3 text-sm leading-7 text-ink/60">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
