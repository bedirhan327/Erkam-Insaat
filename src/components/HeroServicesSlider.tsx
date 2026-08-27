"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { services } from "@/data/services";
import { company } from "@/data/company";

const SLIDE_MS = 6500;

export function HeroServicesSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();
  const touchX = useRef(0);

  const go = useCallback((next: number) => {
    setIndex((next + services.length) % services.length);
    setProgress(0);
  }, []);

  const goNext = useCallback(() => go(index + 1), [go, index]);
  const goPrev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    if (paused || reduced) return;
    const tick = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 100;
        return p + 100 / (SLIDE_MS / 50);
      });
    }, 50);
    const slide = window.setInterval(goNext, SLIDE_MS);
    return () => {
      window.clearInterval(tick);
      window.clearInterval(slide);
    };
  }, [goNext, paused, reduced, index]);

  const slide = services[index];

  return (
    <section
      className="relative h-[100svh] min-h-[560px] overflow-hidden md:min-h-[640px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const diff = touchX.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) goNext();
          else goPrev();
        }
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.2 : 0.9, ease: "easeOut" }}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={index === 0}
            className="object-cover"
            sizes="100vw"
          />
          {/* Mobile: soft bottom fade only — photo stays dominant */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/25 md:hidden" />
          {/* Desktop: stronger side wash for longer copy */}
          <div className="absolute inset-0 hidden bg-gradient-to-r from-black/80 via-black/45 to-black/20 md:block" />
          <div className="absolute inset-0 hidden bg-gradient-to-t from-black/65 via-transparent to-black/30 md:block" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-8 pt-24 sm:pb-10 md:px-8 md:pb-28">
        {/* Progress — Ayna style, above copy */}
        <div className="mb-5 flex gap-1.5 md:mb-8 md:hidden">
          {services.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`${s.shortTitle} slaydına git`}
              onClick={() => go(i)}
              className="relative h-[2px] flex-1 overflow-hidden bg-white/30"
            >
              <span
                className="absolute inset-y-0 left-0 bg-white transition-all"
                style={{
                  width: i === index ? `${progress}%` : i < index ? "100%" : "0%",
                }}
              />
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id + "-copy"}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reduced ? 0.15 : 0.4 }}
            className="max-w-2xl"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/90 md:tracking-[0.32em] md:text-gold-soft">
              {slide.eyebrow}
            </p>
            <h1 className="font-display mt-2 text-[2rem] leading-[1.1] text-white sm:text-4xl md:mt-4 md:text-6xl lg:text-7xl">
              {slide.shortTitle}
            </h1>

            {/* Desktop only — keep rich copy off the phone */}
            <p className="mt-5 hidden max-w-xl text-sm leading-relaxed text-white/80 md:block md:text-base">
              {slide.summary}
            </p>
            <ul className="mt-5 hidden flex-wrap gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-steel md:flex">
              {slide.items.map((item) => (
                <li key={item.slug} className="border-l border-gold/50 pl-3">
                  {item.title}
                </li>
              ))}
            </ul>

            <Link
              href={`/hizmetler/${slide.items[0]?.slug ?? slide.slug}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-white transition hover:text-gold md:mt-8 md:uppercase md:tracking-[0.2em] md:text-gold"
            >
              Detaylı İncele
              <span aria-hidden>›</span>
            </Link>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between gap-6 md:mt-10">
          <div className="hidden gap-2 md:flex">
            {services.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`${s.shortTitle} slaydına git`}
                onClick={() => go(i)}
                className="relative h-1.5 w-10 overflow-hidden bg-white/25"
              >
                <span
                  className="absolute inset-y-0 left-0 bg-gold transition-all"
                  style={{
                    width: i === index ? `${progress}%` : i < index ? "100%" : "0%",
                  }}
                />
              </button>
            ))}
          </div>

          <div className="flex gap-3 md:ml-auto">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Önceki"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-black/20 text-white backdrop-blur-sm transition hover:border-gold hover:text-gold md:h-11 md:w-11"
            >
              ←
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Sonraki"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-black/20 text-white backdrop-blur-sm transition hover:border-gold hover:text-gold md:h-11 md:w-11"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <aside className="pointer-events-none absolute right-3 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 md:right-6 lg:flex">
        <div className="pointer-events-auto flex flex-col items-center gap-4">
          <span className="origin-center rotate-90 whitespace-nowrap text-[10px] uppercase tracking-[0.28em] text-white/70">
            Bizi Takip Edin
          </span>
          <div className="mt-10 flex flex-col gap-3">
            <a
              href={company.social.instagram}
              className="text-[10px] uppercase tracking-[0.18em] text-white/75 transition hover:text-gold"
            >
              IG
            </a>
            <a
              href={company.social.linkedin}
              className="text-[10px] uppercase tracking-[0.18em] text-white/75 transition hover:text-gold"
            >
              IN
            </a>
          </div>
        </div>
      </aside>
    </section>
  );
}
