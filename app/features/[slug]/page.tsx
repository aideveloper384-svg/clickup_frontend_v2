import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogFeatureDetail } from "@/components/features/CatalogFeatureDetail";
import { FeatureDetail } from "@/components/features/FeatureDetail";
import { catalogFeatures, getCatalogFeature } from "@/lib/feature-catalog";
import { allFeatures, getFeature } from "@/lib/features";

type FeaturePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [...allFeatures, ...catalogFeatures].map((feature) => ({ slug: feature.slug }));
}

export async function generateMetadata({ params }: FeaturePageProps): Promise<Metadata> {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (feature) return { title: feature.name, description: feature.heroDescription };
  const catalogEntry = getCatalogFeature(slug);
  if (catalogEntry) return { title: catalogEntry.name, description: catalogEntry.summary };
  return {};
}

export default async function FeaturePage({ params }: FeaturePageProps) {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (feature) {
    return (
      <main id="main-content" className="flex-1 overflow-clip">
        <FeatureDetail feature={feature} />
      </main>
    );
  }

  const catalogEntry = getCatalogFeature(slug);
  if (catalogEntry) {
    const parent = getFeature(catalogEntry.parentSlug)!;
    return (
      <main id="main-content" className="flex-1 overflow-clip">
        <CatalogFeatureDetail entry={catalogEntry} parent={parent} />
      </main>
    );
  }

  notFound();
}
