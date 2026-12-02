"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  accountLinks,
  navigationMenus,
  pricingLink,
} from "@/lib/navigation";

function Chevron({ open = false }: { open?: boolean }) {
  return (
    <svg
      viewBox="0 0 12 8"
      className={`h-2 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      fill="none"
      aria-hidden="true"
    >
      <path d="m1 1.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);

  const activeMenu = navigationMenus.find((menu) => menu.id === openMenu);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileCloseRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        mobileTriggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = mobilePanelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    mobileTriggerRef.current?.focus();
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="shrink-0 text-xl font-black tracking-tight transition-colors duration-200 hover:text-moss"
          aria-label="Northstar home"
        >
          Northstar
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navigationMenus.map((menu) => (
            <button
              key={menu.id}
              type="button"
              id={`trigger-${menu.id}`}
              aria-expanded={openMenu === menu.id}
              aria-controls={`menu-${menu.id}`}
              aria-haspopup="true"
              data-menu-trigger={menu.id}
              className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                openMenu === menu.id ? "bg-sage text-ink" : "text-ink/70 hover:bg-sage/60 hover:text-ink"
              }`}
              onClick={() => setOpenMenu(openMenu === menu.id ? null : menu.id)}
              onMouseEnter={() => setOpenMenu(menu.id)}
              onFocus={() => setOpenMenu(menu.id)}
            >
              {menu.label}
              <Chevron open={openMenu === menu.id} />
            </button>
          ))}
          <Link
            href={pricingLink.href}
            className="rounded-full px-3 py-2 text-sm font-semibold text-ink/70 transition-colors duration-200 hover:bg-sage/60 hover:text-ink"
            onMouseEnter={() => setOpenMenu(null)}
            onFocus={() => setOpenMenu(null)}
          >
            {pricingLink.label}
          </Link>
        </nav>

        <div className="hidden items-center gap-2 lg:flex" onMouseEnter={() => setOpenMenu(null)}>
          <Link
            href={accountLinks.login.href}
            className="rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-200 hover:bg-sage/60"
          >
            {accountLinks.login.label}
          </Link>
          <Link
            href={accountLinks.signup.href}
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition-colors duration-200 hover:bg-moss"
          >
            {accountLinks.signup.label}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href={accountLinks.signup.href}
            className="rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-white transition-colors duration-200 hover:bg-moss"
          >
            {accountLinks.signup.label}
          </Link>
          <button
            ref={mobileTriggerRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            data-mobile-menu-trigger
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 transition-colors duration-200 hover:bg-sage"
            onClick={() => setMobileOpen(true)}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
              <path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {activeMenu && (
        <div
          id={`menu-${activeMenu.id}`}
          role="region"
          aria-labelledby={`trigger-${activeMenu.id}`}
          data-desktop-menu={activeMenu.id}
          className="absolute inset-x-0 top-full hidden max-h-[calc(100vh-4.75rem)] overflow-y-auto border-b border-ink/10 bg-white shadow-soft lg:block"
        >
          <div className="mx-auto max-w-7xl px-10 py-7">
            <div className="mb-5 flex items-end justify-between gap-8 border-b border-ink/10 pb-5">
              <div>
                <p className="font-display text-2xl">{activeMenu.label}</p>
                <p className="mt-1 text-sm text-ink/55">{activeMenu.introduction}</p>
              </div>
              <span className="shrink-0 text-xs font-bold uppercase tracking-widest text-moss">Explore Northstar</span>
            </div>
            <div className="grid grid-cols-3 gap-x-5 gap-y-1 xl:grid-cols-4">
              {activeMenu.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-paper"
                  onClick={() => setOpenMenu(null)}
                >
                  <span className="flex items-center justify-between gap-3 text-sm font-bold">
                    {item.label}
                    <span className="text-moss opacity-0 transition-opacity duration-200 group-hover:opacity-100" aria-hidden="true">→</span>
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-ink/50">{item.description}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden" data-mobile-drawer>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="absolute inset-0 bg-ink/40"
            onClick={closeMobile}
          />
          <div
            ref={mobilePanelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="absolute inset-y-0 right-0 flex w-[min(88vw,24rem)] max-w-full flex-col overflow-y-auto bg-paper shadow-soft"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
              <span className="text-xl font-black">Northstar</span>
              <button
                ref={mobileCloseRef}
                type="button"
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 transition-colors duration-200 hover:bg-sage"
                onClick={closeMobile}
              >
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
                  <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav className="flex-1 px-5 py-5" aria-label="Mobile navigation">
              <div className="space-y-2">
                {navigationMenus.map((menu) => {
                  const expanded = mobileSection === menu.id;
                  return (
                    <div key={menu.id} className="rounded-2xl border border-ink/10 bg-white/60">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={`mobile-menu-${menu.id}`}
                        data-mobile-section={menu.id}
                        className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left font-bold"
                        onClick={() => setMobileSection(expanded ? null : menu.id)}
                      >
                        {menu.label}
                        <Chevron open={expanded} />
                      </button>
                      {expanded && (
                        <div id={`mobile-menu-${menu.id}`} className="border-t border-ink/10 px-2 py-2">
                          {menu.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-ink/70 transition-colors duration-200 hover:bg-sage/60 hover:text-ink"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <Link
                href={pricingLink.href}
                className="mt-3 block rounded-2xl border border-ink/10 bg-white/60 px-4 py-4 font-bold transition-colors duration-200 hover:bg-sage/60"
              >
                {pricingLink.label}
              </Link>
            </nav>

            <div className="grid grid-cols-2 gap-3 border-t border-ink/10 p-5">
              <Link href={accountLinks.login.href} className="button-secondary px-3">
                {accountLinks.login.label}
              </Link>
              <Link href={accountLinks.signup.href} className="button-primary px-3">
                {accountLinks.signup.label}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
