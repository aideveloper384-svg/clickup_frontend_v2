"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";

const tabs = [
  {
    id: "plan",
    label: "Plan",
    eyebrow: "A plan everyone can read",
    title: "Turn a big ambition into a clear next step.",
    description: "Shape the outcome, assign the work, and see how each piece contributes without stitching together a status report.",
    href: "/features/tasks",
    linkLabel: "Explore planning",
    bullets: ["Flexible views for different working styles", "Ownership that is visible at a glance"],
  },
  {
    id: "write",
    label: "Write",
    eyebrow: "Knowledge with a pulse",
    title: "Keep the brief beside the work it inspires.",
    description: "Draft, discuss, and decide in a document that stays connected to the plan instead of disappearing into a folder.",
    href: "/features/docs",
    linkLabel: "Explore documents",
    bullets: ["Shared pages for living team knowledge", "Decisions connected to their full context"],
  },
  {
    id: "talk",
    label: "Talk",
    eyebrow: "Conversation without the scavenger hunt",
    title: "Have the conversation where it makes sense.",
    description: "Bring quick questions and thoughtful discussion into the same workspace, with a natural path from words to action.",
    href: "/features/chat",
    linkLabel: "Explore conversation",
    bullets: ["Focused channels for teams and projects", "A clear way to turn discussion into tasks"],
  },
];

export function HomeTabs() {
  const [activeId, setActiveId] = useState("plan");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = tabs.findIndex((tab) => tab.id === activeId);
  const active = tabs[activeIndex];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    setActiveId(tabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section data-home-tabs className="bg-white/45" aria-labelledby="everything-title">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">Everything in one place</p>
          <h2 id="everything-title" className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Less time finding the work. More time moving it forward.</h2>
        </div>

        <div className="mt-10 overflow-hidden rounded-[2rem] border border-ink/10 bg-paper shadow-soft">
          <div role="tablist" aria-label="Ways to work in Northstar" className="grid grid-cols-3 border-b border-ink/10 bg-white p-2">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                ref={(element) => { tabRefs.current[index] = element; }}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={activeId === tab.id}
                aria-controls={`panel-${tab.id}`}
                tabIndex={activeId === tab.id ? 0 : -1}
                data-tab={tab.id}
                className={`rounded-full px-3 py-3 text-sm font-bold transition-colors duration-200 ${
                  activeId === tab.id ? "bg-ink text-white" : "text-ink/55 hover:bg-sage/60 hover:text-ink"
                }`}
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            key={active.id}
            id={`panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            data-tab-panel={active.id}
            className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:p-14"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-moss">{active.eyebrow}</p>
              <h3 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">{active.title}</h3>
              <p className="mt-5 text-base leading-7 text-ink/60">{active.description}</p>
              <ul className="mt-6 space-y-3">
                {active.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm font-semibold">
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sage text-[10px] text-moss" aria-hidden="true">✓</span>
                    {bullet}
                  </li>
                ))}
              </ul>
              <Link href={active.href} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-moss transition-colors duration-200 hover:text-ink">
                {active.linkLabel} <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="min-w-0 rounded-3xl border border-ink/10 bg-white p-5 sm:p-7" aria-label={`${active.label} workspace illustration`}>
              {active.id === "plan" && (
                <div>
                  <div className="flex items-center justify-between"><p className="text-sm font-black">Autumn launch</p><span className="rounded-full bg-sage px-2.5 py-1 text-[10px] font-bold text-moss">6 milestones</span></div>
                  <div className="mt-6 space-y-5">
                    {["Find the central idea", "Build the first edition", "Share it with the world"].map((item, index) => (
                      <div key={item} className="grid grid-cols-[1.5rem_1fr] gap-3">
                        <div className="flex flex-col items-center"><span className={`h-4 w-4 rounded-full border-4 ${index === 0 ? "border-moss bg-sage" : "border-ink/10 bg-white"}`} />{index < 2 && <span className="h-8 w-px bg-ink/10" />}</div>
                        <div><p className="text-sm font-bold">{item}</p><div className="mt-2 h-2 rounded-full bg-paper"><div className={`h-full rounded-full ${index === 0 ? "w-4/5 bg-moss" : index === 1 ? "w-2/5 bg-ember" : "w-1/6 bg-ink/20"}`} /></div></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {active.id === "write" && (
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-moss">Project brief</p>
                  <h4 className="mt-3 font-display text-3xl">A simpler way to launch</h4>
                  <p className="mt-4 text-sm leading-6 text-ink/55">Bring the purpose, audience, and open questions into one page the whole team can shape.</p>
                  <div className="mt-5 space-y-2"><div className="h-2 w-full rounded bg-ink/10" /><div className="h-2 w-11/12 rounded bg-ink/10" /><div className="h-2 w-4/6 rounded bg-ink/10" /></div>
                  <div className="mt-6 rounded-xl bg-sage/60 p-4"><p className="text-xs font-bold">A note from the team</p><p className="mt-2 text-xs leading-5 text-ink/55">The clearest brief is the one that makes room for a better idea.</p></div>
                </div>
              )}
              {active.id === "talk" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 border-b border-ink/10 pb-4"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f2d5c9] text-xs font-black">#</span><div><p className="text-sm font-black">launch-studio</p><p className="text-[10px] text-ink/40">A place for the launch team</p></div></div>
                  <div className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage text-[10px] font-black">AM</span><div className="rounded-2xl rounded-tl-sm bg-paper p-3 text-xs leading-5">The new outline is ready. Does the opening feel true to our idea?</div></div>
                  <div className="flex flex-row-reverse gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8e2f2] text-[10px] font-black">JL</span><div className="rounded-2xl rounded-tr-sm bg-sage/60 p-3 text-xs leading-5">It does. I added one thought and turned the next step into a task.</div></div>
                  <div className="rounded-xl border border-ink/10 px-4 py-3 text-xs text-ink/35">Write a thoughtful reply…</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
