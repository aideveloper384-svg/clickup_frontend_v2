import Link from "next/link";

const agents = [
  { name: "Scout", role: "Finds the useful signals", initials: "SC", color: "bg-sage" },
  { name: "Scribe", role: "Turns discussion into a record", initials: "SR", color: "bg-[#e8e2f2]" },
  { name: "Pilot", role: "Keeps the next step moving", initials: "PI", color: "bg-[#f2d5c9]" },
];

export function AgentsBand() {
  return (
    <section data-agents-band className="bg-ink text-white" aria-labelledby="agents-title">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b9d7ad]">Northstar agents</p>
          <h2 id="agents-title" className="mt-4 font-display text-4xl leading-tight sm:text-5xl">A little less busywork. A lot more room for your best thinking.</h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/60">Give repeatable responsibilities to agents that understand the surrounding work. You set the direction; they help with the distance between steps.</p>
          <Link href="/brain/agents" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-bold text-ink transition-colors duration-200 hover:bg-sage">
            Meet Northstar agents <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute inset-8 rounded-full bg-moss/30 blur-3xl" aria-hidden="true" />
          <div className="relative rounded-[2rem] border border-white/15 bg-white/5 p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div><p className="text-xs text-white/45">Your agent team</p><p className="mt-1 font-display text-2xl">Quietly making progress</p></div>
              <span className="flex h-3 w-3 rounded-full bg-[#b9d7ad]" aria-label="Agents available" />
            </div>
            <div className="mt-3 divide-y divide-white/10">
              {agents.map((agent) => (
                <div key={agent.name} className="flex items-center gap-4 py-4">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${agent.color} text-xs font-black text-ink`}>{agent.initials}</span>
                  <div className="min-w-0 flex-1"><p className="font-bold">{agent.name}</p><p className="mt-1 text-xs text-white/50">{agent.role}</p></div>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-bold text-white/55">Ready</span>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-white/10 p-4 text-xs leading-5 text-white/65"><span className="font-bold text-white">Next up:</span> Gather the week’s decisions and prepare a clear starting point for Monday.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
