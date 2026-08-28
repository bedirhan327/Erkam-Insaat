"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { company } from "@/data/company";

/** Çapraz izlerden sonra: yatay çizgi + logo aynı anda */
const REVEAL_DESKTOP = 2.0;
const REVEAL_MOBILE = 1.5;
const DURATION_DESKTOP = 8200;
const DURATION_MOBILE = 5600;

const round2 = (n: number) => Math.round(n * 100) / 100;

const PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const a = (i * 137.508) % 360;
  const r = 14 + ((i * 53) % 70);
  const rad = (a * Math.PI) / 180;
  const size = round2(2 + (i % 4) * 1.2);
  return {
    id: i,
    left: `${round2(50 + Math.cos(rad) * r)}%`,
    top: `${round2(42 + Math.sin(rad) * (r * 0.68))}%`,
    sizePx: `${size}px`,
    delay: round2((i % 8) * 0.05),
  };
});

const SPARKS = Array.from({ length: 10 }, (_, i) => {
  const angle = (i / 10) * Math.PI * 2;
  return {
    id: i,
    x: round2(Math.cos(angle) * 120),
    y: round2(Math.sin(angle) * 90),
    delay: round2((i % 5) * 0.03),
  };
});

const TRAILS_ALL = [
  "M -12 78 C 22 30, 52 14, 112 36",
  "M -8 92 C 28 52, 58 38, 110 58",
  "M 2 12 C 32 38, 62 62, 108 84",
  "M -10 48 C 26 62, 54 74, 114 28",
  "M 108 18 C 72 40, 40 58, -8 70",
];

function useIsMobileLite() {
  const [lite, setLite] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(
      "(max-width: 768px), (pointer: coarse) and (max-width: 1024px)",
    );
    const sync = () => setLite(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return lite;
}

export function LogoSplash() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();
  const lite = useIsMobileLite();

  const reveal = lite ? REVEAL_MOBILE : REVEAL_DESKTOP;
  const durationMs = lite ? DURATION_MOBILE : DURATION_DESKTOP;
  const trails = lite ? TRAILS_ALL.slice(0, 3) : TRAILS_ALL;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const total = reduced ? 650 : durationMs;
    const timer = window.setTimeout(() => setVisible(false), total);
    return () => window.clearTimeout(timer);
  }, [mounted, reduced, durationMs]);

  useEffect(() => {
    if (!mounted) return;
    document.body.style.overflow = visible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mounted, visible]);

  if (!mounted) {
    return (
      <div
        className="fixed inset-0 z-[100] overflow-hidden bg-black"
        aria-hidden
      />
    );
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] overflow-hidden bg-black [transform:translateZ(0)]"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: reduced ? 0.2 : 0.65, ease: "easeInOut" },
          }}
          aria-hidden
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 48% at 50% 44%, rgba(201,168,76,0.22) 0%, rgba(10,10,10,0.4) 45%, #000 78%)",
            }}
          />

          {reduced ? (
            <div className="flex h-full items-center justify-center px-6">
              <img
                src={company.logo}
                alt={company.name}
                className="h-[min(52vw,220px)] w-[min(52vw,220px)] rounded-full object-contain"
                decoding="async"
              />
            </div>
          ) : (
            <>
              {/* Çapraz izler — mobilde SVG blur yok */}
              <svg
                className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden
              >
                <defs>
                  <linearGradient id="trailGold" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#C9A84C" stopOpacity="0" />
                    <stop offset="45%" stopColor="#F3E6C0" stopOpacity="1" />
                    <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {trails.map((d, i) => (
                  <motion.path
                    key={d}
                    d={d}
                    fill="none"
                    stroke="url(#trailGold)"
                    strokeWidth={i % 2 === 0 ? 0.45 : 0.28}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
                    transition={{
                      duration: lite ? 1.55 : 2.0,
                      delay: 0.06 + i * 0.12,
                      times: [0, 0.55, 1],
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </svg>

              {/* Yatay çizgi — logo ile aynı anda */}
              <motion.div
                className="pointer-events-none absolute left-1/2 top-[44%] z-10 h-[2px] w-[min(96vw,860px)] -translate-x-1/2 -translate-y-1/2 will-change-transform"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(243,230,192,1), transparent)",
                  boxShadow: lite
                    ? "0 0 18px rgba(201,168,76,0.45)"
                    : "0 0 28px 4px rgba(201,168,76,0.5)",
                }}
                initial={{ opacity: 0, scaleX: 0.08 }}
                animate={{ opacity: [0, 1, 0.55, 0.2], scaleX: [0.08, 1, 1, 1] }}
                transition={{
                  duration: lite ? 1.7 : 2.2,
                  delay: reveal,
                  times: [0, 0.3, 0.6, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              {/* Enerji flash — tek katman */}
              <motion.div
                className="pointer-events-none absolute left-1/2 top-[44%] z-[8] h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
                style={{
                  background:
                    "radial-gradient(circle, rgba(243,230,192,0.5) 0%, transparent 70%)",
                }}
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{ opacity: [0, 0.85, 0], scale: [0.3, 2.2, 2.8] }}
                transition={{ duration: 1.35, delay: reveal, ease: "easeOut" }}
              />

              {/* Desktop-only: kıvılcım + parçacık */}
              {!lite && (
                <>
                  <div className="pointer-events-none absolute left-1/2 top-[44%] z-[9]">
                    {SPARKS.map((s) => (
                      <motion.span
                        key={s.id}
                        className="absolute h-1 w-1 rounded-full bg-[#F3E6C0]"
                        initial={{ x: 0, y: 0, opacity: 0, scale: 0.5 }}
                        animate={{
                          x: s.x,
                          y: s.y,
                          opacity: [0, 1, 0],
                          scale: [0.5, 1, 0.3],
                        }}
                        transition={{
                          duration: 1.4,
                          delay: reveal + s.delay,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      />
                    ))}
                  </div>

                  <div className="pointer-events-none absolute inset-0 z-0">
                    {PARTICLES.map((p) => (
                      <motion.span
                        key={p.id}
                        className="absolute rounded-full bg-[#E8D5A3]"
                        style={{
                          left: p.left,
                          top: p.top,
                          width: p.sizePx,
                          height: p.sizePx,
                        }}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: [0, 0.65, 0.35], scale: [0.5, 1, 0.9] }}
                        transition={{
                          duration: 2.9,
                          delay: reveal + 0.18 + p.delay,
                          ease: "easeOut",
                        }}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* Logo + yazı */}
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6">
                <div className="relative flex flex-col items-center">
                  <motion.div
                    className="relative will-change-transform"
                    initial={{ opacity: 0, scale: 0.86 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: lite ? 1.05 : 1.35,
                      delay: reveal,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {!lite &&
                      [0, 1].map((i) => (
                        <motion.div
                          key={i}
                          className="absolute left-1/2 top-1/2 rounded-full border border-[#C9A84C]/40"
                          style={{
                            width: "100%",
                            height: "100%",
                            marginLeft: "-50%",
                            marginTop: "-50%",
                          }}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{
                            opacity: [0, 0.5, 0],
                            scale: [0.95, 1.45 + i * 0.18],
                          }}
                          transition={{
                            duration: 2.0,
                            delay: reveal + 0.12 + i * 0.22,
                            ease: "easeOut",
                          }}
                        />
                      ))}

                    <div
                      className="absolute -inset-6 rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(201,168,76,0.35) 0%, transparent 70%)",
                      }}
                    />

                    <img
                      src={company.logo}
                      alt={company.name}
                      decoding="async"
                      fetchPriority="high"
                      className="relative h-[min(44vw,200px)] w-[min(44vw,200px)] rounded-full object-contain shadow-[0_0_60px_rgba(201,168,76,0.4)] md:h-[min(46vw,220px)] md:w-[min(46vw,220px)]"
                    />

                    {!lite && (
                      <motion.div
                        className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 1.25, delay: reveal + 0.6 }}
                      >
                        <motion.div
                          className="absolute -inset-y-4 w-[38%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/35 to-transparent"
                          initial={{ x: "-130%" }}
                          animate={{ x: "290%" }}
                          transition={{
                            duration: 1.25,
                            delay: reveal + 0.6,
                            ease: "easeInOut",
                          }}
                        />
                      </motion.div>
                    )}
                  </motion.div>

                  {/* Yansıma — sadece desktop */}
                  {!lite && (
                    <motion.div
                      className="relative mt-1 w-[min(46vw,220px)] origin-top scale-y-[-1] opacity-35"
                      style={{
                        maskImage:
                          "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 68%)",
                        WebkitMaskImage:
                          "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 68%)",
                      }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.35 }}
                      transition={{ duration: 0.9, delay: reveal + 0.18 }}
                    >
                      <img
                        src={company.logo}
                        alt=""
                        aria-hidden
                        decoding="async"
                        className="h-[min(46vw,220px)] w-full rounded-full object-contain"
                      />
                    </motion.div>
                  )}

                  <motion.div
                    className="mt-5 text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.85,
                      delay: reveal + 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <p
                      className="text-[clamp(1.3rem,4.5vw,2rem)] font-semibold tracking-[0.28em] text-transparent"
                      style={{
                        backgroundImage:
                          "linear-gradient(180deg, #F8F0D4 0%, #C9A84C 48%, #8F732E 100%)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                      }}
                    >
                      ERKAM
                    </p>
                    <div className="mx-auto mt-3 h-px w-20 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />
                    <p className="mt-3 text-[clamp(0.55rem,1.8vw,0.7rem)] tracking-[0.22em] text-[#E8D5A3]/90">
                      MÜHENDİSLİK · MİMARLIK · İNŞAAT
                    </p>
                  </motion.div>
                </div>
              </div>

              <motion.div
                className="pointer-events-none absolute inset-0 z-30 bg-black"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0, 1] }}
                transition={{
                  duration: durationMs / 1000,
                  times: [0, 0.78, 1],
                  ease: "easeInOut",
                }}
              />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
