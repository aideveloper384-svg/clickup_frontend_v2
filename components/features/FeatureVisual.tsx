import type { Feature } from "@/lib/features";

const groupColors = {
  projects: "bg-sage",
  communication: "bg-[#f2d5c9]",
  knowledge: "bg-[#e8e2f2]",
  time: "bg-[#efe5bd]",
};

export function FeatureVisual({ feature }: { feature: Feature }) {
  return (
    <div
      data-feature-visual={feature.slug}
      role="img"
      aria-label={`Original ${feature.name} concept: ${feature.visual.title}`}
      className="relative mx-auto w-full max-w-xl"
    >
      <div className={`absolute -right-3 -top-4 h-24 w-24 rounded-full ${groupColors[feature.group]} opacity-70`} aria-hidden="true" />
      <div className="relative rounded-[1.75rem] border border-ink/10 bg-ink p-2 shadow-soft">
        <div className="overflow-hidden rounded-[1.35rem] bg-[#fbfaf6]" aria-hidden="true">
          <div className="flex items-center justify-between border-b border-ink/10 bg-white px-5 py-3">
            <span className="text-[10px] font-black">Northstar / {feature.name}</span>
            <span className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-ember" /><span className="h-2 w-2 rounded-full bg-moss" /></span>
          </div>
          <div className="p-5 sm:p-7">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-moss">{feature.visual.label}</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl">{feature.visual.title}</h2>

            {feature.group === "projects" && (
              <div className="mt-6 space-y-3">
                {feature.visual.items.map((item, index) => (
                  <div key={item} className="rounded-xl border border-ink/10 bg-white p-3.5">
                    <div className="flex items-center gap-3"><span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${groupColors[feature.group]} text-[9px] font-black`}>{String(index + 1).padStart(2, "0")}</span><p className="min-w-0 flex-1 text-xs font-bold">{item}</p><span className="h-2.5 w-2.5 shrink-0 rounded-full border border-ink/20" /></div>
                    <div className="ml-10 mt-2.5 h-1.5 rounded-full bg-paper"><div className={`h-full rounded-full bg-moss ${index === 0 ? "w-4/5" : index === 1 ? "w-3/5" : "w-2/5"}`} /></div>
                  </div>
                ))}
              </div>
            )}

            {feature.group === "communication" && (
              <div className="mt-6 space-y-3">
                {feature.visual.items.map((item, index) => (
                  <div key={item} className={`flex ${index === 1 ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[88%] rounded-2xl p-3.5 text-xs font-semibold leading-5 ${index === 1 ? "rounded-br-sm bg-sage/65" : "rounded-bl-sm border border-ink/10 bg-white"}`}>{item}</div>
                  </div>
                ))}
                <div className="rounded-xl border border-ink/10 px-4 py-3 text-[10px] text-ink/35">Add a thoughtful reply…</div>
              </div>
            )}

            {feature.group === "knowledge" && (
              <div className="mt-6 space-y-4">
                {feature.visual.items.map((item, index) => (
                  <div key={item} className="grid grid-cols-[1.75rem_1fr] gap-3">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-full ${groupColors[feature.group]} text-[9px] font-black`}>{index + 1}</span>
                    <div className="border-b border-ink/10 pb-4"><p className="text-xs font-bold leading-5">{item}</p><div className="mt-2 space-y-1.5"><div className="h-1.5 w-full rounded bg-ink/10" /><div className={`h-1.5 rounded bg-ink/10 ${index === 2 ? "w-1/2" : "w-4/5"}`} /></div></div>
                  </div>
                ))}
              </div>
            )}

            {feature.group === "time" && (
              <div className="mt-6">
                {feature.visual.items.map((item, index) => (
                  <div key={item} className="grid grid-cols-[2rem_1fr] gap-3">
                    <div className="flex flex-col items-center"><span className={`h-4 w-4 rounded-full border-4 ${index === 0 ? "border-moss bg-sage" : "border-ink/15 bg-white"}`} />{index < 2 && <span className="h-12 w-px bg-ink/10" />}</div>
                    <div className="mb-4 rounded-xl border border-ink/10 bg-white p-3.5"><p className="text-xs font-bold leading-5">{item}</p><p className="mt-1.5 text-[9px] text-ink/40">{index === 0 ? "Starting point" : index === 1 ? "Next in the rhythm" : "A useful finish"}</p></div>
                  </div>
                ))}
              </div>
            )}

            <div className={`mt-6 rounded-xl ${groupColors[feature.group]} bg-opacity-50 p-3.5 text-[10px] font-semibold leading-5 text-ink/60`}>{feature.visual.footer}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
