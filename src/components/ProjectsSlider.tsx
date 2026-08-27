"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";

const SLIDE_MS = 7000;

export function ProjectsSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const touchX = useRef(0);

  const go = useCallback((next: number) => {
    setIndex((next + projects.length) % projects.length);
  }, []);

  const goNext = useCallback(() => go(index + 1), [go, index]);
  const goPrev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    if (paused || reduced) return;
    const slide = window.setInterval(goNext, SLIDE_MS);
    return () => window.clearInterval(slide);
  }, [goNext, paused, reduced, index]);

  const project = projects[index];

  return (
    <section
      className="relative h-[100svh] min-h-[640px] overflow-hidden"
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
          key={project.slug}
          className="absolute inset-0"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: reduced ? 0.2 : 0.7 }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-24 pt-28 md:px-8 md:pb-28">
        <p className="text-[11px] uppercase tracking-[0.32em] text-gold-soft">Projelerimiz</p>
        <AnimatePresence mode="wait">
          <motion.div
            key={project.slug + "-text"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reduced ? 0.15 : 0.4 }}
            className="mt-4 max-w-2xl"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-steel">
              {project.location} · {project.status}
            </p>
            <h2 className="font-display mt-3 text-4xl text-white sm:text-5xl md:text-6xl">
              {project.title}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
              {project.summary}
            </p>
            <Link
              href={`/projeler/${project.slug}`}
              className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-gold transition hover:text-gold-soft"
            >
              Detaylı İncele
              <span aria-hidden>→</span>
            </Link>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between">
          <div className="flex gap-2">
            {projects.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                aria-label={p.title}
                onClick={() => go(i)}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  i === index ? "bg-gold" : "bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Önceki proje"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-sm transition hover:border-gold hover:text-gold"
            >
              ←
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Sonraki proje"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-sm transition hover:border-gold hover:text-gold"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
