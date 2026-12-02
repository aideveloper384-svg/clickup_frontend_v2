import Link from "next/link";

const stories = [
  {
    company: "Fieldnote",
    category: "Research & design",
    title: "A research team made its findings easier to use.",
    quote: "Our insights stopped living at the end of a project and started shaping what we did next.",
    result: "One living library",
    detail: "for every question and answer",
    color: "bg-sage",
  },
  {
    company: "Morrow",
    category: "Independent studio",
    title: "A small studio gave every client a clearer view.",
    quote: "We spend our client conversations talking about the work, not explaining where to find it.",
    result: "A shared rhythm",
    detail: "from first brief to final handoff",
    color: "bg-[#f2d5c9]",
  },
  {
    company: "Cedar & Co.",
    category: "Operations",
    title: "An operations group turned updates into action.",
    quote: "The weekly review is shorter now because the context is already there when we arrive.",
    result: "Fewer status loops",
    detail: "and more decisions that stick",
    color: "bg-[#e8e2f2]",
  },
];

export function CustomerStories() {
  return (
    <section data-story-cards className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24" aria-labelledby="stories-title">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">Different work, a clearer way</p>
          <h2 id="stories-title" className="mt-4 font-display text-4xl leading-tight sm:text-5xl">See what a little more direction can do.</h2>
        </div>
        <Link href="/customers" className="w-fit text-sm font-bold text-moss transition-colors duration-200 hover:text-ink">Read customer stories <span aria-hidden="true">→</span></Link>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {stories.map((story) => (
          <article key={story.company} className="h-full">
            <Link href="/customers" className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white/65 transition-colors duration-200 hover:border-moss/40 hover:bg-white" aria-label={`Read the ${story.company} customer story`}>
              <div className={`${story.color} p-6`}>
                <div className="flex items-center justify-between gap-4"><p className="font-display text-2xl font-bold">{story.company}</p><span className="text-[10px] font-bold uppercase tracking-wider text-ink/45">{story.category}</span></div>
                <p className="mt-10 font-display text-2xl leading-8">{story.title}</p>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <blockquote className="text-sm leading-7 text-ink/60">“{story.quote}”</blockquote>
                <div className="mt-7 border-t border-ink/10 pt-5"><p className="font-bold">{story.result}</p><p className="mt-1 text-xs text-ink/45">{story.detail}</p></div>
                <span className="mt-6 text-sm font-bold text-moss">Read the story <span className="inline-block transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span></span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
