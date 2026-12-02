import type { Metadata } from "next";
import { BottomCta } from "@/components/BottomCta";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { faqGroups } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Original answers about the Northstar product, plans, security approach, and contextual intelligence.",
};

export default function FaqsPage() {
  return (
    <main id="main-content" className="flex-1 overflow-clip">
      <PageHero
        eyebrow="A few things worth knowing"
        title="Good questions make for a clearer start."
        description="Explore practical answers about Northstar, from choosing a plan to understanding how intelligent assistance fits into your team’s work."
        primaryLabel="Explore pricing"
        primaryHref="/pricing"
        secondaryLabel="Ask a different question"
        secondaryHref="/contact/contact-sales"
      />
      <div className="divide-y divide-ink/10">
        {faqGroups.map((group) => (
          <div key={group.id} id={group.id} data-faq-group={group.id}>
            <FaqList title={group.title} faqs={group.faqs} />
          </div>
        ))}
      </div>
      <BottomCta
        title="Ready to turn the answers into a workspace?"
        description="Begin with a simple project and discover which Northstar habits work best for your team."
        secondaryLabel="Watch the demo"
        secondaryHref="/on-demand-demo"
      />
    </main>
  );
}
