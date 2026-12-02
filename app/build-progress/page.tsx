import type { Metadata } from "next";
import Link from "next/link";
import { buildPrompts, type PromptStatus } from "@/lib/build-progress";
import { progressRoutes } from "@/lib/progress-routes";

export const metadata: Metadata = {
  title: "Build progress",
  description: "Follow the Northstar site migration, one prompt at a time.",
};

const statusLabels: Record<PromptStatus, string> = {
  pending: "Pending",
  in_progress: "In progress",
  done: "Done",
};

export default function BuildProgressPage() {
  const completed = buildPrompts.filter((prompt) => prompt.status === "done").length;

  return (
    <main id="main-content" className="flex-1">
      <section className="border-b border-ink/10 bg-sage/35">
        <div className="mx-auto max-w-5xl px-6 py-16 lg:px-10 lg:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-moss">Northstar migration</p>
          <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-5xl tracking-tight sm:text-6xl">Build progress</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/65">
                A transparent checklist for building a focused, original Northstar experience on Next.js.
              </p>
            </div>
            <p className="shrink-0 text-sm font-bold text-moss" aria-live="polite">
              {completed} of {buildPrompts.length} complete
            </p>
          </div>
          <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/80" aria-hidden="true">
            <div
              className="h-full rounded-full bg-moss transition-[width] duration-500"
              style={{ width: `${(completed / buildPrompts.length) * 100}%` }}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12 lg:px-10 lg:py-16" aria-label="Migration prompts">
        <ol className="space-y-4">
          {buildPrompts.map((prompt) => (
            <li
              key={prompt.id}
              data-prompt={prompt.id}
              data-status={prompt.status}
              className="rounded-2xl border border-ink/10 bg-white/65 p-5 transition-colors duration-200 hover:border-ink/25 sm:p-6"
            >
              <div className="flex gap-4 sm:gap-5">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-black ${
                    prompt.status === "done"
                      ? "bg-moss text-white"
                      : prompt.status === "in_progress"
                        ? "bg-ember text-white"
                        : "bg-ink/5 text-ink/50"
                  }`}
                  aria-hidden="true"
                >
                  {prompt.status === "done" ? "✓" : prompt.id}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="font-bold">Prompt {prompt.id} · {prompt.title}</h2>
                    <span
                      className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${
                        prompt.status === "done"
                          ? "bg-sage text-moss"
                          : prompt.status === "in_progress"
                            ? "bg-ember/10 text-[#a54128]"
                            : "bg-ink/5 text-ink/50"
                      }`}
                    >
                      {statusLabels[prompt.status]}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-ink/60">{prompt.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-ink/10 bg-white/40" aria-labelledby="route-registry-title">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">Information architecture</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="route-registry-title" className="font-display text-4xl">Route registry</h2>
            <p className="text-sm text-ink/55">{progressRoutes.length} destinations represented in the marketing chrome.</p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-progress-route-list>
            {progressRoutes.map((route) => (
              <li key={route} data-route={route}>
                <Link
                  href={route}
                  className="block break-all rounded-xl border border-ink/10 bg-white px-4 py-3 font-mono text-xs font-semibold text-ink/65 transition-colors duration-200 hover:border-moss/40 hover:text-moss"
                >
                  {route}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
