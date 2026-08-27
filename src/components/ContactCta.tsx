"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { company } from "@/data/company";

const particles = [
  { top: "42%", left: "18%", size: 2, delay: 0 },
  { top: "58%", left: "22%", size: 1.5, delay: 0.4 },
  { top: "48%", left: "78%", size: 2, delay: 0.8 },
  { top: "62%", left: "74%", size: 1.5, delay: 1.1 },
  { top: "38%", left: "48%", size: 1.5, delay: 0.2 },
  { top: "68%", left: "52%", size: 2, delay: 1.4 },
  { top: "55%", left: "12%", size: 1, delay: 0.6 },
  { top: "50%", left: "88%", size: 1, delay: 1.0 },
];

export function ContactCta() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#070707]">
      {/* Soft gold atmosphere behind button */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center_bottom,rgba(201,168,76,0.14)_0%,transparent_55%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[58%] h-[280px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[90px]" />

      {!reduced &&
        particles.map((p, i) => (
          <motion.span
            key={i}
            className="pointer-events-none absolute rounded-full bg-gold-soft/70"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
            }}
            animate={{ opacity: [0.15, 0.9, 0.15], y: [0, -8, 0] }}
            transition={{
              duration: 3.2,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

      <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center md:py-32">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: "0px 0px -8% 0px" }}
          transition={{ duration: reduced ? 0.2 : 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center gap-3">
            <Image
              src={company.logo}
              alt={company.name}
              width={52}
              height={52}
              className="h-12 w-12 rounded-full object-contain ring-1 ring-gold/35"
            />
            <div className="text-left leading-none">
              <p className="font-display text-2xl tracking-[0.28em] text-white">ERKAM</p>
              <div className="mt-1.5 h-px w-full bg-gradient-to-r from-white/50 to-transparent" />
              <p className="mt-1.5 text-[9px] uppercase tracking-[0.28em] text-white/40">
                İnşaat
              </p>
            </div>
          </div>

          <h2 className="font-display mt-14 text-3xl leading-tight text-white/95 sm:text-4xl md:text-5xl">
            Vizyonunuzu gerçeğe dönüştürelim
          </h2>

          <p className="mt-5 max-w-md text-sm text-white/50">
            Proje, ruhsat veya anahtar teslim süreçleri için yanınızdayız.
          </p>

          <motion.div
            className="relative mt-12"
            initial={reduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduced ? 0.2 : 0.95,
              delay: reduced ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Glow aura */}
            <div className="pointer-events-none absolute -inset-6 rounded-full bg-gold/25 blur-2xl" />
            <div className="pointer-events-none absolute -left-4 top-1/2 h-16 w-24 -translate-y-1/2 rounded-full bg-gold/40 blur-xl" />

            <Link
              href="/iletisim"
              className="group relative inline-flex min-w-[260px] items-center justify-center overflow-hidden rounded-md border border-white/15 bg-[#0d0d0d] px-10 py-4 text-sm text-white transition hover:border-gold/50"
            >
              {/* Animated gold border glow from left */}
              <span className="pointer-events-none absolute inset-0 rounded-md shadow-[inset_0_0_0_1px_rgba(201,168,76,0.25)]" />
              <span className="pointer-events-none absolute -left-1 top-0 h-full w-1/2 bg-gradient-to-r from-gold/50 via-gold/15 to-transparent opacity-80" />
              {!reduced && (
                <motion.span
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-gold/35 to-transparent"
                  animate={{ x: ["-120%", "320%"] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    repeatDelay: 1.2,
                    ease: "easeInOut",
                  }}
                />
              )}
              <span className="relative z-10 tracking-wide transition group-hover:text-gold-soft">
                Bizimle İletişime Geçin
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
