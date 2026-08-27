"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { company } from "@/data/company";
import { Reveal } from "@/components/Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

export function AboutPreview() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden">
      <div className="grid lg:grid-cols-2">
        <Reveal y={56} duration={1.2} amount={0.2} className="relative min-h-[420px] lg:min-h-[640px]">
          <motion.div
            className="absolute inset-0"
            initial={reduced ? false : { scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduced ? 0.2 : 1.35, ease }}
          >
            <Image
              src={company.aboutImages.story}
              alt="Erkam İnşaat"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/20 lg:to-black/60" />
          <motion.div
            className="absolute bottom-8 left-6 right-6 md:left-10"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reduced ? 0.2 : 0.95, delay: reduced ? 0 : 0.25, ease }}
          >
            <p className="font-display text-3xl text-white md:text-4xl">{company.owner}</p>
          </motion.div>
        </Reveal>

        <div className="relative flex flex-col justify-center bg-surface px-6 py-16 md:px-12 lg:px-16 lg:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.08),transparent_55%)]" />
          <div className="relative">
            <Reveal delay={0.08} y={36} duration={1}>
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">Hakkımızda</p>
            </Reveal>
            <Reveal delay={0.18} y={40} duration={1.1}>
              <h2 className="font-display mt-4 text-4xl leading-tight text-foreground md:text-5xl">
                Disiplinli mühendislik, kalıcı yapılar.
              </h2>
            </Reveal>
            <Reveal delay={0.28} y={32} duration={1}>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted md:text-base">
                {company.aboutShort}
              </p>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Proje & Mühendislik", src: company.aboutImages.detail },
                { label: "Ruhsat Süreçleri", src: company.aboutImages.site },
                { label: "Taahhüt", src: company.aboutImages.craft },
              ].map((item, i) => (
                <Reveal key={item.label} delay={0.35 + i * 0.1} y={28} duration={0.9}>
                  <div className="group overflow-hidden border border-white/10">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={item.src}
                        alt={item.label}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="200px"
                      />
                      <div className="absolute inset-0 bg-black/35" />
                      <p className="absolute inset-x-0 bottom-0 p-2 text-[10px] uppercase tracking-[0.14em] text-white">
                        {item.label}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.55} y={20} duration={0.85}>
              <Link
                href="/hakkimizda"
                className="mt-10 inline-flex text-sm uppercase tracking-[0.2em] text-gold transition hover:text-gold-soft"
              >
                Detaylı İncele →
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
