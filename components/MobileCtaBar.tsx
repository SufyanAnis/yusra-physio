"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { site, waLink } from "@/lib/config";

/**
 * Sticky bottom action bar on mobile — keeps the single primary CTA
 * ("Book on WhatsApp") visible at all times. Appears after the hero.
 */
export function MobileCtaBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bone/95 px-4 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md transition-transform duration-300 sm:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a
        href={waLink(site.hello)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2.5 rounded-full bg-pine px-6 py-3.5 font-semibold text-cream shadow-cta active:translate-y-px"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Book on WhatsApp
      </a>
    </div>
  );
}
