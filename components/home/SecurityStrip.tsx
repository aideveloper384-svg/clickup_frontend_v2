import Link from "next/link";

export function SecurityStrip() {
  return (
    <section data-security-strip className="mx-auto max-w-7xl px-6 py-16 lg:px-10" aria-labelledby="security-title">
      <div className="flex flex-col gap-6 rounded-3xl border border-moss/20 bg-sage/50 p-6 sm:p-8 md:flex-row md:items-center">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-moss">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true"><path d="M12 3 5 6v5c0 4.6 2.8 8.1 7 10 4.2-1.9 7-5.4 7-10V6l-7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="m8.5 12 2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <div className="min-w-0 flex-1"><h2 id="security-title" className="font-display text-3xl">Your work stays yours.</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-ink/60">Thoughtful safeguards, clear controls, and a shared responsibility to protect the context your team creates.</p></div>
        <Link href="/security" className="inline-flex min-h-12 w-fit shrink-0 items-center justify-center rounded-full border border-ink/20 bg-white px-5 text-sm font-bold transition-colors duration-200 hover:border-ink">Explore security <span className="ml-2" aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
