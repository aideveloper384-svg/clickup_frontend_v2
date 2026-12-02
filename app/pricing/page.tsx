import type { Metadata } from "next";
import { BottomCta } from "@/components/BottomCta";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { ComparisonTable } from "@/components/pricing/ComparisonTable";
import { PricingPlans } from "@/components/pricing/PricingPlans";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Straightforward Northstar plans for personal projects, growing teams, and complex organizations.",
};

const pricingFaqs = [
  { question: "Can I change plans as my team evolves?", answer: "Yes. You can choose a different plan when your needs change. The workspace and its content stay in place while your capabilities change." },
  { question: "How does yearly billing work?", answer: "Yearly billing provides a lower per-member monthly rate, charged as one yearly payment. Use the billing toggle above to compare the original monthly and yearly rates." },
  { question: "Is Free a trial of a paid plan?", answer: "No. Free is its own plan for smaller projects. Paid plans also include a 14-day exploration period so you can understand the difference before committing." },
];

export default function PricingPage() {
  return (
    <main id="main-content" className="flex-1 overflow-clip">
      <PageHero
        eyebrow="Simple, original pricing"
        title="A plan for where you are. Room for where you’re going."
        description="Start small, add capability when it becomes useful, and keep your team’s work connected at every stage. No calculator required to understand the value."
      />
      <PricingPlans />
      <ComparisonTable />
      <FaqList title="Pricing, without the guesswork." faqs={pricingFaqs} />
      <BottomCta
        title="Start with the plan that feels like enough."
        description="You can grow into more capability later. For now, give your team a clear place to begin."
        secondaryLabel="See every question"
        secondaryHref="/faqs"
      />
    </main>
  );
}
