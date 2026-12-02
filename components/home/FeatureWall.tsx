import Link from "next/link";

const features = [
  { label: "Dashboards", href: "/features/dashboards" },
  { label: "Goals", href: "/features/goals" },
  { label: "Automations", href: "/features/automations" },
  { label: "Calendar", href: "/features/calendar" },
  { label: "Forms", href: "/features/forms" },
  { label: "Whiteboards", href: "/features/whiteboards" },
  { label: "Sprints", href: "/features/sprints" },
  { label: "Views", href: "/features/views" },
  { label: "Mind maps", href: "/features/mind-maps" },
  { label: "Time tracking", href: "/features/project-time-tracking" },
  { label: "Knowledge", href: "/features/knowledge-management" },
  { label: "All features", href: "/features" },
];

function FeatureIcon({ index }: { index: number }) {
  const variant = index % 6;
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      {variant === 0 && <><rect x="3.5" y="3.5" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.6" /><rect x="13.5" y="3.5" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.6" /><rect x="3.5" y="13.5" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.6" /><rect x="13.5" y="13.5" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.6" /></>}
      {variant === 1 && <><circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="1.5" fill="currentColor" /></>}
      {variant === 2 && <><path d="M13.5 2.5 5 13h6l-.5 8.5L19 11h-6l.5-8.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></>}
      {variant === 3 && <><rect x="3.5" y="5.5" width="17" height="15" rx="3" stroke="currentColor" strokeWidth="1.6" /><path d="M7.5 3v5M16.5 3v5M3.5 10h17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>}
      {variant === 4 && <><path d="M5 4h14v16H5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M8 8h8M8 12h8M8 16h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>}
      {variant === 5 && <><path d="m12 3 2.2 5.3L20 9l-4.2 4 1.1 5.8L12 16l-4.9 2.8L8.2 13 4 9l5.8-.7L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></>}
    </svg>
  );
}

export function FeatureWall() {
  return (
    <section data-feature-wall className="border-y border-ink/10 bg-white/45" aria-labelledby="feature-wall-title">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">More ways to make it yours</p>
          <h2 id="feature-wall-title" className="mt-4 font-display text-4xl leading-tight sm:text-5xl">A whole toolkit, without the toolbox clutter.</h2>
          <p className="mt-5 text-base leading-7 text-ink/55">Choose the view or habit that fits. Every feature speaks to the same underlying work.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {features.map((feature, index) => (
            <Link key={feature.href} href={feature.href} className="group flex min-h-36 flex-col items-center justify-center rounded-2xl border border-ink/10 bg-white px-3 py-5 text-center transition-colors duration-200 hover:border-moss/40 hover:bg-sage/30">
              <span className="text-moss transition-transform duration-200 group-hover:-translate-y-1"><FeatureIcon index={index} /></span>
              <span className="mt-4 text-sm font-bold">{feature.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
