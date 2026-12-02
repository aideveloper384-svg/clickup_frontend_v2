import type { Metadata } from "next";
import { BottomCta } from "@/components/BottomCta";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { SalesContactForm } from "@/components/forms/SalesContactForm";

export const metadata: Metadata = {
  title: "Contact sales",
  description: "Prepare a Northstar sales request with a private form that stores and sends nothing.",
};

const contactFaqs = [
  { question: "What should I include in my message?", answer: "A short description of your team, the work you want to organize, and any specific requirements is enough to establish the context. A phone number is entirely optional." },
  { question: "Will this form send my details?", answer: "No. This version of the site has no backend and stores nothing. It demonstrates the accessible form and success flow without retaining your information." },
];

export default function ContactSalesPage() {
  return (
    <main id="main-content" className="flex-1 overflow-clip">
      <PageHero
        eyebrow="A useful conversation starts here"
        title="Bring us the complicated version."
        description="Whether you are coordinating a growing team or rethinking an established process, a little context helps shape a more useful Northstar conversation."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 lg:grid-cols-[0.75fr_1.25fr] lg:px-10 lg:pb-24" aria-label="Sales contact">
        <aside className="rounded-3xl bg-ink p-7 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b9d7ad]">What we can explore</p>
          <ul className="mt-6 space-y-5 text-sm leading-6 text-white/70">
            <li><span className="block font-bold text-white">A thoughtful rollout</span>Start with one team and build a rhythm that can travel.</li>
            <li><span className="block font-bold text-white">Plans and permissions</span>Match capability and access to the shape of your organization.</li>
            <li><span className="block font-bold text-white">Your specific questions</span>Make space for the requirements that make your work different.</li>
          </ul>
        </aside>
        <SalesContactForm />
      </section>
      <div className="bg-white/45"><FaqList title="Before we talk." faqs={contactFaqs} /></div>
      <BottomCta
        title="Just looking for a starting point?"
        description="Explore the plans at your own pace, then return when a conversation would be useful."
        primaryLabel="Explore pricing"
        primaryHref="/pricing"
        secondaryLabel="Read the FAQs"
        secondaryHref="/faqs"
      />
    </main>
  );
}
