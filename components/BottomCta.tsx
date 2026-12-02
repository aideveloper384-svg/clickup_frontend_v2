import Link from "next/link";

type BottomCtaProps = {
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function BottomCta({
  title,
  description,
  primaryLabel = "Get started",
  primaryHref = "/signup",
  secondaryLabel,
  secondaryHref,
}: BottomCtaProps) {
  return (
    <section className="px-6 pb-20 lg:px-10 lg:pb-24">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-sage px-6 py-12 text-center sm:px-10 lg:py-16">
        <h2 className="mx-auto max-w-3xl font-display text-4xl leading-tight sm:text-5xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-ink/65">{description}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={primaryHref} className="button-primary">{primaryLabel}</Link>
          {secondaryLabel && secondaryHref && (
            <Link href={secondaryHref} className="button-secondary">{secondaryLabel}</Link>
          )}
        </div>
      </div>
    </section>
  );
}
