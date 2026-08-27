"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { company } from "@/data/company";

export function LogoSplash() {
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    const total = reduced ? 600 : 4000;
    const timer = window.setTimeout(() => setVisible(false), total);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: { duration: reduced ? 0.25 : 0.55, ease: "easeInOut" },
          }}
          aria-hidden={!visible}
        >
          {/* Stage light */}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-[38%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[640px] sm:w-[640px]"
            style={{
              background:
                "radial-gradient(circle, rgba(201,168,76,0.32) 0%, rgba(201,168,76,0.1) 28%, transparent 65%)",
            }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduced ? 0.3 : 1.1 }}
          />

          <div className="relative flex flex-col items-center">
            {/* ONLY the circular badge */}
            <motion.div
              className="relative"
              initial={reduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.55 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: reduced ? 0.25 : 1.2,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="relative h-[200px] w-[200px] overflow-hidden rounded-full shadow-[0_0_60px_rgba(201,168,76,0.4)] ring-1 ring-gold/50 sm:h-[240px] sm:w-[240px]">
                <Image
                  src={company.logo}
                  alt={company.legalName}
                  width={480}
                  height={480}
                  priority
                  className="h-full w-full scale-[1.14] object-cover object-center"
                />

                {!reduced && (
                  <motion.div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(115deg, transparent 38%, rgba(255,245,210,0.55) 50%, transparent 62%)",
                      mixBlendMode: "screen",
                    }}
                    initial={{ x: "-140%" }}
                    animate={{ x: "140%" }}
                    transition={{ duration: 1.2, delay: 0.85, ease: "easeInOut" }}
                  />
                )}
              </div>
            </motion.div>

            {/* Reflection of the circle */}
            <motion.div
              className="pointer-events-none relative mt-1 h-[70px] w-[200px] overflow-hidden sm:w-[240px]"
              style={{
                maskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 88%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 88%)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ duration: 0.9, delay: reduced ? 0 : 0.5 }}
            >
              <div className="origin-top scale-y-[-1]">
                <div className="mx-auto h-[200px] w-[200px] overflow-hidden rounded-full sm:h-[240px] sm:w-[240px]">
                  <Image
                    src={company.logo}
                    alt=""
                    width={480}
                    height={480}
                    aria-hidden
                    className="h-full w-full scale-[1.14] object-cover object-center blur-[1.5px]"
                  />
                </div>
              </div>
              <div className="absolute inset-x-[20%] top-0 h-px bg-gradient-to-r from-transparent via-[#e8d5a3] to-transparent" />
            </motion.div>

            {/* Text under the circle */}
            <motion.div
              className="mt-8 flex flex-col items-center text-center"
              initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: reduced ? 0 : 0.75 }}
            >
              <p className="font-display text-[clamp(2.1rem,7vw,3.2rem)] leading-none tracking-[0.34em] text-[#e8d5a3]">
                ERKAM
              </p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.42em] text-white/90 sm:text-xs">
                İnşaat
              </p>
              <motion.div
                className="mt-4 h-px w-24 bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: reduced ? 0 : 1.05 }}
              />
              <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-[#a8adb5] sm:text-[11px]">
                Mühendislik · Mimarlık · İnşaat
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
