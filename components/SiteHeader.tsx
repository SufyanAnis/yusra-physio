"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import { site } from "@/lib/config";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-bone/85 backdrop-blur-md"
          : "border-b border-transparent bg-bone/0"
      }`}
    >
      <div className="container-x section flex h-[72px] items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label={`${site.name} — home`}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-pine font-serif text-lg font-semibold text-cream">
            YA
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-[1.05rem] font-medium text-ink">
              {site.name}
            </span>
            <span className="block text-xs text-muted">{site.role}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <CtaButton size="md">Book on WhatsApp</CtaButton>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-cream text-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-line bg-bone lg:hidden"
        >
          <nav className="container-x section flex flex-col py-3" aria-label="Mobile">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/60 py-3.5 text-base font-medium text-ink last:border-0"
              >
                {n.label}
              </a>
            ))}
            <div className="pt-4">
              <CtaButton size="lg" className="w-full">
                Book on WhatsApp
              </CtaButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
