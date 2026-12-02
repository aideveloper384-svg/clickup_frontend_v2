import Link from "next/link";
import { BottomCta } from "@/components/BottomCta";
import { LogoRow } from "@/components/LogoRow";
import { PageHero } from "@/components/PageHero";
import { AgentsBand } from "@/components/home/AgentsBand";
import { CustomerStories } from "@/components/home/CustomerStories";
import { FeatureWall } from "@/components/home/FeatureWall";
import { HomeTabs } from "@/components/home/HomeTabs";
import { ProductMock } from "@/components/home/ProductMock";
import { ProductPillars } from "@/components/home/ProductPillars";
import { SecurityStrip } from "@/components/home/SecurityStrip";

export default function HomePage() {
  return (
    <main id="main-content" className="flex-1 overflow-clip">
      <aside data-announcement-bar className="bg-ink text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-3 text-center text-xs sm:flex-row sm:items-center sm:justify-center sm:gap-3 lg:px-10">
          <p><span className="mr-2 rounded-full bg-white/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#b9d7ad]">New</span>A field guide for calmer, clearer collaboration.</p>
          <Link href="/resources/guides" className="mx-auto w-fit font-bold text-white underline decoration-white/30 underline-offset-4 transition-colors duration-200 hover:text-[#b9d7ad] sm:mx-0">Read the guide <span aria-hidden="true">→</span></Link>
        </div>
      </aside>

      <div data-home-hero>
        <PageHero
          eyebrow="Your work, pointing in the same direction"
          title="Move work forward. Keep your bearings."
          description="Northstar brings plans, conversations, knowledge, and intelligent assistance into one clear workspace—so your team always knows what matters and what comes next."
          primaryLabel="Get started"
          primaryHref="/signup"
          secondaryLabel="Watch the overview"
          secondaryHref="/on-demand-demo"
        >
          <ProductMock />
        </PageHero>
      </div>

      <LogoRow
        label="A shared direction for teams with something meaningful to make"
        items={["Fieldnote", "Morrow", "Cedar & Co.", "Open Meadow", "Lumen Works"]}
      />
      <ProductPillars />
      <HomeTabs />
      <AgentsBand />
      <CustomerStories />
      <FeatureWall />
      <SecurityStrip />
      <div data-closing-cta>
        <BottomCta
          title="Give your next good idea a clear way forward."
          description="Bring your team, your plans, and your best thinking together in a workspace designed for meaningful progress."
          secondaryLabel="Talk with our team"
          secondaryHref="/contact/contact-sales"
        />
      </div>
    </main>
  );
}
