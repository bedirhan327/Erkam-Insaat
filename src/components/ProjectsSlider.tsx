"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";

const SLIDE_MS = 7000;
const VIDEO_SLIDE_MS = 14000;

export function ProjectsSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();
  const touchX = useRef(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const project = projects[index];
  const hasVideo = Boolean(project.video) && !reduced;
  const slideMs = hasVideo ? VIDEO_SLIDE_MS : SLIDE_MS;

  const go = useCallback((next: number) => {
    setIndex((next + projects.length) % projects.length);
    setProgress(0);
  }, []);

  const goNext = useCallback(() => go(index + 1), [go, index]);
  const goPrev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    if (paused || reduced) return;
    const tick = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 100;
        return p + 100 / (slideMs / 50);
      });
    }, 50);
    const slide = window.setInterval(goNext, slideMs);
    return () => {
      window.clearInterval(tick);
      window.clearInterval(slide);
    };
  }, [goNext, paused, reduced, index, slideMs]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;
    video.currentTime = 0;
    const play = video.play();
    if (play) play.catch(() => undefined);
    return () => {
      video.pause();
    };
  }, [project.slug, hasVideo]);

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
      <motion.div
        className="absolute inset-0"
        initial={reduced ? false : { scale: 1.06, opacity: 0.65 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: reduced ? 0.2 : 1.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={project.slug}
            className="absolute inset-0"
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -28 }}
            transition={{ duration: reduced ? 0.2 : 0.65 }}
          >
            {hasVideo ? (
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover"
                src={project.video}
                poster={project.image}
                muted
                playsInline
                loop
                autoPlay
                preload="metadata"
                aria-label={`${project.title} drone videosu`}
              />
            ) : (
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="100vw"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/25 md:hidden" />
            <div className="absolute inset-0 hidden bg-gradient-to-r from-black/85 via-black/50 to-black/20 md:block" />
            <div className="absolute inset-0 hidden bg-gradient-to-t from-black/70 via-transparent to-black/30 md:block" />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-8 pt-24 sm:pb-10 md:px-8 md:pb-28">
        <div className="mb-5 flex gap-1.5 md:mb-8 md:hidden">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              aria-label={p.title}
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
            key={project.slug + "-text"}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reduced ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/90 md:tracking-[0.32em] md:text-gold-soft">
              Projelerimiz
            </p>
            <h2 className="font-display mt-2 text-[2rem] leading-[1.1] text-white sm:text-4xl md:mt-3 md:text-6xl">
              {project.title}
            </h2>
            <p className="mt-5 hidden max-w-xl text-sm leading-relaxed text-white/80 md:block md:text-base">
              {project.summary}
            </p>
            <Link
              href={`/projeler/${project.slug}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-white transition hover:text-gold md:mt-8 md:uppercase md:tracking-[0.2em] md:text-gold"
            >
              Detaylı İncele
              <span aria-hidden>›</span>
            </Link>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between md:mt-10">
          <div className="hidden gap-2 md:flex">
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
          <div className="flex gap-3 md:ml-auto">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Önceki proje"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-black/20 text-white backdrop-blur-sm transition hover:border-gold hover:text-gold md:h-11 md:w-11"
            >
              ←
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Sonraki proje"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-black/20 text-white backdrop-blur-sm transition hover:border-gold hover:text-gold md:h-11 md:w-11"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
