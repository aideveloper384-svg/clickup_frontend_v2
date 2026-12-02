const mockTasks = [
  { title: "Refine the launch story", owner: "AM", tone: "bg-sage", date: "Today" },
  { title: "Review the prototype", owner: "JL", tone: "bg-[#f2d5c9]", date: "Tue" },
  { title: "Prepare the team readout", owner: "SK", tone: "bg-[#e8e2f2]", date: "Wed" },
];

export function ProductMock() {
  return (
    <div
      data-product-mock
      role="img"
      aria-label="An original Northstar workspace concept showing a launch plan, task owners, progress, and a helpful summary."
      className="relative mx-auto w-full max-w-xl"
    >
      <div className="absolute -right-3 -top-4 h-24 w-24 rounded-full bg-ember/20" aria-hidden="true" />
      <div className="absolute -bottom-5 -left-4 h-28 w-28 rounded-full bg-sage" aria-hidden="true" />
      <div className="relative rounded-[1.75rem] border border-ink/10 bg-ink p-2 shadow-soft">
        <div className="overflow-hidden rounded-[1.35rem] bg-[#fbfaf6]" aria-hidden="true">
          <div className="flex h-11 items-center justify-between border-b border-ink/10 bg-white px-4">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-ember" />
              <span className="h-2 w-2 rounded-full bg-[#e7c964]" />
              <span className="h-2 w-2 rounded-full bg-moss" />
            </div>
            <span className="rounded-md bg-paper px-2.5 py-1 text-[9px] font-bold text-ink/45">northstar / studio launch</span>
            <div className="flex -space-x-1">
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white bg-sage text-[7px] font-black">AM</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#f2d5c9] text-[7px] font-black">JL</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-[7.5rem_1fr]">
            <div className="hidden border-r border-ink/10 bg-white/60 p-3 sm:block">
              <p className="px-2 text-[9px] font-black">Northstar</p>
              <div className="mt-4 space-y-1.5 text-[8px] font-semibold text-ink/45">
                <div className="rounded-md bg-sage px-2 py-2 font-bold text-moss">Overview</div>
                <div className="px-2 py-2">My work</div>
                <div className="px-2 py-2">Calendar</div>
                <div className="px-2 py-2">Documents</div>
              </div>
              <p className="mt-5 px-2 text-[7px] font-bold uppercase tracking-wider text-ink/30">Favorites</p>
              <div className="mt-2 space-y-2 px-2 text-[8px] text-ink/45">
                <p className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-ember" />Launch plan</p>
                <p className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-moss" />Research</p>
              </div>
            </div>

            <div className="min-w-0 p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-moss">Tuesday · Studio team</p>
                  <h2 className="mt-1 font-display text-xl">Make the launch feel simple.</h2>
                </div>
                <span className="shrink-0 rounded-full bg-sage px-2 py-1 text-[8px] font-bold text-moss">On track</span>
              </div>

              <div className="mt-4 rounded-xl border border-ink/10 bg-white p-3">
                <div className="flex items-center justify-between text-[8px] font-bold">
                  <span>Launch readiness</span>
                  <span className="text-moss">72%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10">
                  <div className="h-full w-[72%] rounded-full bg-moss" />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-paper p-2"><p className="text-[7px] text-ink/40">Open</p><p className="mt-0.5 text-xs font-black">08</p></div>
                  <div className="rounded-lg bg-paper p-2"><p className="text-[7px] text-ink/40">Moving</p><p className="mt-0.5 text-xs font-black">12</p></div>
                  <div className="rounded-lg bg-paper p-2"><p className="text-[7px] text-ink/40">Complete</p><p className="mt-0.5 text-xs font-black">21</p></div>
                </div>
              </div>

              <div className="mt-3 rounded-xl border border-ink/10 bg-white px-3 py-1">
                {mockTasks.map((task) => (
                  <div key={task.title} className="flex items-center gap-2 border-b border-ink/5 py-2.5 last:border-0">
                    <span className="h-3 w-3 shrink-0 rounded-full border border-ink/20" />
                    <p className="min-w-0 flex-1 truncate text-[9px] font-bold">{task.title}</p>
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${task.tone} text-[7px] font-black`}>{task.owner}</span>
                    <span className="hidden w-7 text-right text-[7px] text-ink/35 min-[400px]:block">{task.date}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-xl bg-[#eee9f6] p-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[9px] font-black text-moss">N</span>
                  <p className="text-[8px] font-black">A useful summary, right where you need it</p>
                </div>
                <p className="mt-2 text-[8px] leading-4 text-ink/55">The launch is moving well. Two decisions need your attention before the team readout.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
