import Link from "next/link";

type PillarIconName = "tasks" | "chat" | "docs" | "brain";

const pillars: Array<{
  title: string;
  href: string;
  description: string;
  detail: string;
  icon: PillarIconName;
  color: string;
}> = [
  { title: "Tasks", href: "/features/tasks", description: "Turn intent into clear ownership.", detail: "Priorities, timing, and progress without the chase.", icon: "tasks", color: "bg-sage" },
  { title: "Chat", href: "/features/chat", description: "Talk where the work is happening.", detail: "Conversations that keep their context and purpose.", icon: "chat", color: "bg-[#f2d5c9]" },
  { title: "Docs", href: "/features/docs", description: "Give every idea a useful shape.", detail: "Living pages for briefs, decisions, and shared knowledge.", icon: "docs", color: "bg-[#e8e2f2]" },
  { title: "Intelligence", href: "/brain", description: "Find clarity in connected work.", detail: "Assistance grounded in the plans you already have.", icon: "brain", color: "bg-[#efe5bd]" },
];

function PillarIcon({ name }: { name: PillarIconName }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      {name === "tasks" && <><rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.6" /><path d="m8 12 2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></>}
      {name === "chat" && <><path d="M5 17.5A7.5 7.5 0 1 1 19.5 12c0 4-3.5 7-7.5 7H5v-1.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>}
      {name === "docs" && <><path d="M6 3.5h8l4 4V20H6V3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M14 3.5v4h4M9 12h6M9 15.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>}
      {name === "brain" && <><path d="M12 4.5a4 4 0 0 0-7.5 2A4.5 4.5 0 0 0 5 15a4 4 0 0 0 7 4.5A4 4 0 0 0 19 15a4.5 4.5 0 0 0 .5-8.5 4 4 0 0 0-7.5-2Z" stroke="currentColor" strokeWidth="1.5" /><path d="M12 4.5v15M8 9l4 3 4-3M8 15l4-3 4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></>}
    </svg>
  );
}

export function ProductPillars() {
  return (
    <section data-product-pillars className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24" aria-labelledby="pillars-title">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">The essentials, thoughtfully connected</p>
          <h2 id="pillars-title" className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Four places to begin. One direction for everything.</h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-ink/55">Start with what your team needs today. Northstar keeps the door open for everything tomorrow.</p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((pillar) => (
          <Link
            key={pillar.href}
            href={pillar.href}
            className="group flex min-h-72 flex-col rounded-3xl border border-ink/10 bg-white/65 p-6 transition-colors duration-200 hover:border-moss/40 hover:bg-white"
          >
            <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${pillar.color} text-ink transition-transform duration-200 group-hover:-rotate-3`}>
              <PillarIcon name={pillar.icon} />
            </span>
            <h3 className="mt-7 text-2xl font-bold">{pillar.title}</h3>
            <p className="mt-3 font-display text-xl leading-7">{pillar.description}</p>
            <p className="mt-3 text-sm leading-6 text-ink/55">{pillar.detail}</p>
            <span className="mt-auto pt-6 text-sm font-bold text-moss">Explore {pillar.title} <span className="inline-block transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
