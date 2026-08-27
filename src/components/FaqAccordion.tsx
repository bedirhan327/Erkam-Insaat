"use client";

import { useState } from "react";
import { faqs } from "@/data/faqs";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <div className="divide-y divide-white/10 border border-white/10 bg-[#101010]/80">
      {faqs.map((item, index) => {
        const open = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : item.id)}
              className="flex w-full items-start justify-between gap-6 px-5 py-5 text-left transition hover:bg-white/[0.03] md:px-7 md:py-6"
            >
              <span className="flex gap-4 md:gap-5">
                <span className="mt-0.5 text-[11px] tracking-[0.16em] text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={`text-base leading-snug md:text-lg ${
                    open ? "text-gold-soft" : "text-foreground"
                  }`}
                >
                  {item.question}
                </span>
              </span>
              <span
                className={`mt-1 shrink-0 text-lg leading-none text-gold transition ${
                  open ? "rotate-45" : ""
                }`}
                aria-hidden
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-6 text-sm leading-relaxed text-muted md:px-7 md:pl-[4.25rem] md:text-[15px]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
