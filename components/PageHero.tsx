import Link from "next/link";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  children,
}: PageHeroProps) {
  return (
    <section className={`mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:px-10 lg:py-28 ${children ? "lg:grid-cols-[1.05fr_0.95fr]" : "lg:grid-cols-1"}`}>
      <div className="min-w-0">
        <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-moss">
          <span className="h-px w-8 bg-moss" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="max-w-3xl font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-7 max-w-xl text-lg leading-8 text-ink/70">{description}</p>
        {(primaryLabel && primaryHref) || (secondaryLabel && secondaryHref) ? (
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {primaryLabel && primaryHref && (
              <Link href={primaryHref} className="button-primary">{primaryLabel}</Link>
            )}
            {secondaryLabel && secondaryHref && (
              <Link href={secondaryHref} className="button-secondary">{secondaryLabel}</Link>
            )}
          </div>
        ) : null}
      </div>
      {children && <div className="min-w-0">{children}</div>}
    </section>
  );
}
