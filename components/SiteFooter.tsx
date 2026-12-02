import Link from "next/link";
import { footerGroups } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-white/45">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Link href="/" className="text-2xl font-black tracking-tight transition-colors duration-200 hover:text-moss">
              Northstar
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-ink/55">
              A clearer way to plan, make, and move meaningful work forward together.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {footerGroups.map((group) => (
              <nav key={group.title} aria-label={`${group.title} links`}>
                <h2 className="text-xs font-black uppercase tracking-[0.16em] text-ink/45">{group.title}</h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm font-semibold text-ink/65 transition-colors duration-200 hover:text-moss"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-ink/10 pt-6 text-xs text-ink/45 sm:flex-row sm:items-center sm:justify-between">
          <p>Northstar. Built around your direction.</p>
          <p>Original words, thoughtful tools, no noise.</p>
        </div>
      </div>
    </footer>
  );
}
