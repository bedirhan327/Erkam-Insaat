"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { company } from "@/data/company";

const chips = ["Proje", "Ruhsat", "Taahhüt", "MEP", "Danışmanlık"];

export function ContactCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-8%", "8%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1.12, 1]);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });
  const glowX = useTransform(springX, [0, 1], ["20%", "80%"]);
  const glowY = useTransform(springY, [0, 1], ["30%", "70%"]);
  const glowBg = useMotionTemplate`radial-gradient(520px circle at ${glowX} ${glowY}, rgba(201,168,76,0.22), transparent 55%)`;

  function onMove(e: React.MouseEvent<HTMLElement>) {
    if (reduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMove}
      className="relative min-h-[78vh] overflow-hidden border-t border-white/10"
    >
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: bgScale }}>
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=1200&fit=crop&q=80"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/40" />
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: glowBg }} />

      {/* Animated gold sweep line */}
      {!reduced && (
        <motion.div
          className="pointer-events-none absolute left-0 top-1/3 h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(232,213,163,0.55), transparent)",
          }}
          animate={{ x: ["-40%", "40%", "-40%"], opacity: [0.2, 0.7, 0.2] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-5 py-24 md:px-8">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            className="text-[11px] uppercase tracking-[0.36em] text-gold"
            initial={reduced ? false : { opacity: 0, letterSpacing: "0.55em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.36em" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            İletişim
          </motion.p>

          <motion.h2
            className="font-display mt-5 max-w-3xl text-4xl leading-[1.05] text-white md:text-6xl lg:text-7xl"
            initial={reduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.15 }}
          >
            Projenizi birlikte{" "}
            <span className="bg-gradient-to-r from-gold-soft via-gold to-gold-soft bg-clip-text text-transparent">
              planlayalım
            </span>
          </motion.h2>

          <motion.p
            className="mt-6 max-w-xl text-sm leading-relaxed text-white/70 md:text-base"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.25 }}
          >
            Ruhsat, mühendislik veya anahtar teslim yapım için bize ulaşın. Tek bir görüşmeyle
            doğru yolu netleştirelim.
          </motion.p>
        </motion.div>

        {/* Floating service chips */}
        <motion.div
          className="mt-10 flex flex-wrap gap-3"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
        >
          {chips.map((chip, i) => (
            <motion.span
              key={chip}
              className="border border-white/15 bg-white/5 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-white/75 backdrop-blur-md"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.06 }}
              whileHover={reduced ? undefined : { y: -4, borderColor: "rgba(201,168,76,0.6)", color: "#e8d5a3" }}
            >
              {chip}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.45 }}
        >
          <motion.a
            href={company.phoneHref}
            className="group relative inline-flex items-center justify-center overflow-hidden px-8 py-4 text-sm uppercase tracking-[0.2em] text-black"
            whileHover={reduced ? undefined : { scale: 1.03 }}
            whileTap={reduced ? undefined : { scale: 0.98 }}
          >
            <span className="absolute inset-0 bg-gold transition group-hover:bg-gold-soft" />
            {!reduced && (
              <motion.span
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent"
                animate={{ x: ["-120%", "120%"] }}
                transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }}
              />
            )}
            <span className="relative z-10">{company.phone}</span>
          </motion.a>

          <motion.div whileHover={reduced ? undefined : { scale: 1.03 }} whileTap={reduced ? undefined : { scale: 0.98 }}>
            <Link
              href="/iletisim"
              className="group relative inline-flex items-center justify-center overflow-hidden border border-white/30 px-8 py-4 text-sm uppercase tracking-[0.2em] text-white transition hover:border-gold hover:text-gold"
            >
              <span className="absolute inset-0 origin-left scale-x-0 bg-white/5 transition duration-300 group-hover:scale-x-100" />
              <span className="relative z-10 inline-flex items-center gap-2">
                Formu Doldurun
                <span className="transition group-hover:translate-x-1" aria-hidden>
                  →
                </span>
              </span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom marquee */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden border-t border-white/10 bg-black/30 py-3 backdrop-blur-sm">
          <motion.div
            className="flex whitespace-nowrap text-[11px] uppercase tracking-[0.35em] text-white/35"
            animate={reduced ? undefined : { x: ["0%", "-50%"] }}
            transition={reduced ? undefined : { duration: 22, repeat: Infinity, ease: "linear" }}
          >
            {Array.from({ length: 2 }).map((_, loop) => (
              <span key={loop} className="flex">
                {[
                  "Erkam İnşaat",
                  "Mühendislik",
                  "Mimarlık",
                  "Ruhsat",
                  "Taahhüt",
                  "Proje Yönetimi",
                  "İstanbul",
                ].map((word) => (
                  <span key={`${loop}-${word}`} className="mx-6">
                    {word} <span className="text-gold/50">✦</span>
                  </span>
                ))}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
