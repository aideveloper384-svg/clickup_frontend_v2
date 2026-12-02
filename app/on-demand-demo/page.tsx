import type { Metadata } from "next";
import { BottomCta } from "@/components/BottomCta";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { DemoRequestForm } from "@/components/forms/DemoRequestForm";

export const metadata: Metadata = {
  title: "On-demand demo",
  description: "Request a thoughtful Northstar tour through a private, stateless demonstration form.",
};

const demoFaqs = [
  { question: "What does the overview cover?", answer: "The tour follows a project from its first brief through planning, conversation, and a clear team update, with a short look at contextual intelligence along the way." },
  { question: "Does this form create an account?", answer: "No. This demonstration has no authentication and no backend. Your entries are not transmitted or stored; submitting simply reveals the local success state." },
];

export default function OnDemandDemoPage() {
  return (
    <main id="main-content" className="flex-1 overflow-clip">
      <PageHero
        eyebrow="A tour on your schedule"
        title="See how a clear workspace comes together."
        description="Explore a Northstar project from first thought to shared progress. Tell us a little about your team so the example has a useful starting point."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 lg:grid-cols-[0.75fr_1.25fr] lg:px-10 lg:pb-24" aria-label="Demo request">
        <aside>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">The guided path</p>
          <ol className="mt-6 space-y-6">
            {["Begin with a focused project brief", "Shape a plan with visible ownership", "Keep decisions and conversation connected", "Share an update without rebuilding the story"].map((item, index) => (
              <li key={item} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage text-xs font-black text-moss">{index + 1}</span><p className="pt-1 text-sm font-semibold leading-6">{item}</p></li>
            ))}
          </ol>
        </aside>
        <DemoRequestForm />
      </section>
      <div className="bg-white/45"><FaqList title="Before you press play." faqs={demoFaqs} /></div>
      <BottomCta
        title="Prefer to find your own way?"
        description="Start with a blank Northstar project and give your next idea a practical shape."
        secondaryLabel="Compare plans"
        secondaryHref="/pricing"
      />
    </main>
  );
}
