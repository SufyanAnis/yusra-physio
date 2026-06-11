"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="mx-auto flex max-w-prose flex-col gap-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-q-${i}`;
        const panelId = `${baseId}-a-${i}`;
        return (
          <div
            key={f.q}
            className="overflow-hidden rounded-2xl border border-line bg-surface transition-colors"
          >
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
              >
                <span className="font-serif text-lg font-medium text-ink">
                  {f.q}
                </span>
                <span
                  className={`grid h-7 w-7 flex-none place-items-center rounded-full border border-line text-pine transition-transform duration-300 ${
                    isOpen ? "rotate-45 bg-sage-soft" : ""
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="px-5 pb-5 text-muted sm:px-6"
            >
              <p>{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
