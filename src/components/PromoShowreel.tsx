"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { company } from "@/data/company";

type PromoShowreelProps = {
  variant?: "home" | "about";
};

export function PromoShowreel({ variant = "home" }: PromoShowreelProps) {
  const isHome = variant === "home";
  const reduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduced) return;

    const tryPlay = () => {
      video.play().catch(() => undefined);
    };

    tryPlay();
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);
    return () => {
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
    };
  }, [reduced]);

  if (isHome) {
    return (
      <section className="relative h-[100dvh] overflow-hidden supports-[height:100svh]:h-[100svh]">
        <div className="absolute inset-0 overflow-hidden">
          {reduced ? (
            <Image
              src={company.aboutImages.site}
              alt="Erkam hakkımızda"
              fill
              className="object-cover"
              sizes="100vw"
            />
          ) : (
            <video
              ref={videoRef}
              className="absolute left-1/2 top-1/2 h-full w-full min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover"
              src={company.promoVideo}
              poster={company.aboutImages.site}
              muted
              playsInline
              loop
              autoPlay
              preload="auto"
              aria-label="Erkam hakkımızda videosu"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent md:hidden" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-black/88 via-black/50 to-black/20 md:block" />
          <div className="absolute inset-0 hidden bg-gradient-to-t from-black/70 via-transparent to-black/30 md:block" />
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-8 pt-24 sm:pb-10 md:px-8 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: reduced ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <h2 className="font-display text-[2rem] leading-[1.1] text-white sm:text-4xl md:text-6xl">
              Hakkımızda
            </h2>
            <Link
              href="/hakkimizda"
              className="mt-4 inline-flex items-center gap-2 text-sm text-white transition hover:text-gold md:mt-8 md:uppercase md:tracking-[0.2em] md:text-gold"
            >
              Detaylı İncele
              <span aria-hidden>›</span>
            </Link>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[72vh] overflow-hidden border-y border-white/10">
      <div className="absolute inset-0 overflow-hidden">
        {reduced ? (
          <Image
            src={company.aboutImages.site}
            alt="Erkam hakkımızda"
            fill
            className="object-cover"
            sizes="100vw"
          />
        ) : (
          <video
            ref={videoRef}
            className="absolute left-1/2 top-1/2 h-full w-full min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover"
            src={company.promoVideo}
            poster={company.aboutImages.site}
            muted
            playsInline
            loop
            autoPlay
            preload="auto"
            aria-label="Erkam hakkımızda videosu"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-7xl items-end px-5 py-16 md:items-center md:px-8 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: reduced ? 0.15 : 0.5 }}
          className="max-w-xl"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold-soft">Hakkımızda</p>
          <p className="font-display mt-4 text-3xl leading-snug text-white md:text-5xl">
            Teknik güç ile estetiği birleştirerek geleceğe değer katan yapılar inşa ediyoruz.
          </p>
          <Link
            href="/hakkimizda"
            className="mt-8 inline-flex border border-gold px-6 py-3 text-xs uppercase tracking-[0.18em] text-gold transition hover:bg-gold hover:text-black"
          >
            Detaylı İncele →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
