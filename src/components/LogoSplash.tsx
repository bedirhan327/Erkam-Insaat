"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { company } from "@/data/company";

const DURATION_MS = 5600;
/** Çapraz izlerden sonra: yatay çizgi + logo aynı anda */
const REVEAL = 1.35;

const round2 = (n: number) => Math.round(n * 100) / 100;

const PARTICLES = Array.from({ length: 46 }, (_, i) => {
  const a = (i * 137.508) % 360;
  const r = 10 + ((i * 53) % 80);
  const rad = (a * Math.PI) / 180;
  const size = round2(1.6 + (i % 5) * 1.35);
  return {
    id: i,
    left: `${round2(50 + Math.cos(rad) * r)}%`,
    top: `${round2(42 + Math.sin(rad) * (r * 0.68))}%`,
    sizePx: `${size}px`,
    glow: `0 0 ${round2(size * 2.4)}px rgba(201,168,76,0.75)`,
    blur: i % 3 === 0,
    delay: round2((i % 12) * 0.06),
    driftX: round2(((i % 5) - 2) * 8),
    driftY: round2(-10 - (i % 6) * 4),
  };
});

const SPARKS = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2;
  return {
    id: i,
    x: round2(Math.cos(angle) * 140),
    y: round2(Math.sin(angle) * 100),
    delay: round2((i % 8) * 0.03),
  };
});

const ORBIT_SHARDS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2 + 0.2;
  return {
    id: i,
    x: round2(Math.cos(angle) * (90 + (i % 3) * 28)),
    y: round2(Math.sin(angle) * (70 + (i % 4) * 18)),
    w: `${6 + (i % 3) * 5}px`,
    h: `${3 + (i % 2) * 3}px`,
    rot: (i * 41) % 360,
    delay: round2((i % 6) * 0.04),
  };
});

const TRAILS = [
  "M -12 78 C 22 30, 52 14, 112 36",
  "M -8 92 C 28 52, 58 38, 110 58",
  "M 2 12 C 32 38, 62 62, 108 84",
  "M -10 48 C 26 62, 54 74, 114 28",
  "M 108 18 C 72 40, 40 58, -8 70",
];

export function LogoSplash() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const total = reduced ? 650 : DURATION_MS;
    const timer = window.setTimeout(() => setVisible(false), total);
    return () => window.clearTimeout(timer);
  }, [mounted, reduced]);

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
          className="fixed inset-0 z-[100] overflow-hidden bg-black"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: reduced ? 0.2 : 0.55, ease: "easeInOut" },
          }}
          aria-hidden
        >
          {/* Living vignette */}
          <motion.div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 44%, rgba(201,168,76,0.28) 0%, rgba(10,10,10,0.45) 42%, #000 78%)",
            }}
            animate={{ opacity: [0.55, 1, 0.85] }}
            transition={{ duration: 2.8, delay: REVEAL, ease: "easeOut" }}
          />

          {reduced ? (
            <div className="flex h-full items-center justify-center px-6">
              <img
                src={company.logo}
                alt={company.name}
                className="h-[min(52vw,220px)] w-[min(52vw,220px)] rounded-full object-cover shadow-[0_0_60px_rgba(201,168,76,0.35)]"
              />
            </div>
          ) : (
            <>
              {/* 1) Çapraz ışık izleri */}
              <svg
                className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden
              >
                <defs>
                  <linearGradient id="trailGold" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#C9A84C" stopOpacity="0" />
                    <stop offset="40%" stopColor="#F3E6C0" stopOpacity="1" />
                    <stop offset="70%" stopColor="#C9A84C" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
                  </linearGradient>
                  <filter id="trailGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="0.85" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                {TRAILS.map((d, i) => (
                  <motion.path
                    key={d}
                    d={d}
                    fill="none"
                    stroke="url(#trailGold)"
                    strokeWidth={i % 2 === 0 ? 0.48 : 0.28}
                    strokeLinecap="round"
                    filter="url(#trailGlow)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: [0, 1, 1],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 1.4,
                      delay: 0.04 + i * 0.09,
                      times: [0, 0.55, 1],
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </svg>

              {/* 2) Yatay çizgi + logo — aynı anda */}
              <motion.div
                className="pointer-events-none absolute left-1/2 top-[44%] z-10 h-[2px] w-[min(96vw,860px)] -translate-x-1/2 -translate-y-1/2"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(232,213,163,0.35) 18%, rgba(243,230,192,1) 50%, rgba(232,213,163,0.35) 82%, transparent 100%)",
                  boxShadow:
                    "0 0 28px 4px rgba(201,168,76,0.55), 0 0 80px 12px rgba(201,168,76,0.25)",
                }}
                initial={{ opacity: 0, scaleX: 0.06 }}
                animate={{ opacity: [0, 1, 0.7, 0.25], scaleX: [0.06, 1.05, 1, 1] }}
                transition={{
                  duration: 1.6,
                  delay: REVEAL,
                  times: [0, 0.28, 0.55, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              {/* İkincil ince flare */}
              <motion.div
                className="pointer-events-none absolute left-1/2 top-[44%] z-10 h-px w-[min(70vw,520px)] -translate-x-1/2 -translate-y-1/2"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.75), transparent)",
                }}
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: [0, 0.9, 0], scaleX: [0, 1, 1] }}
                transition={{ duration: 0.9, delay: REVEAL + 0.08 }}
              />

              {/* Merkez enerji patlaması */}
              <motion.div
                className="pointer-events-none absolute left-1/2 top-[44%] z-[8] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(243,230,192,0.55) 0%, rgba(201,168,76,0.2) 35%, transparent 70%)",
                }}
                initial={{ opacity: 0, scale: 0.2 }}
                animate={{ opacity: [0, 1, 0], scale: [0.2, 2.4, 3.2] }}
                transition={{ duration: 1.1, delay: REVEAL, ease: "easeOut" }}
              />

              {/* Kıvılcım saçılımı */}
              <div className="pointer-events-none absolute left-1/2 top-[44%] z-[9]">
                {SPARKS.map((s) => (
                  <motion.span
                    key={s.id}
                    className="absolute h-1 w-1 rounded-full bg-[#F3E6C0]"
                    style={{ boxShadow: "0 0 10px 2px rgba(201,168,76,0.9)" }}
                    initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                    animate={{
                      x: s.x,
                      y: s.y,
                      opacity: [0, 1, 0],
                      scale: [0.4, 1.2, 0.2],
                    }}
                    transition={{
                      duration: 1.05,
                      delay: REVEAL + s.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                ))}
              </div>

              {/* Yörüngede altın shard’lar */}
              <div className="pointer-events-none absolute left-1/2 top-[44%] z-[9] [perspective:800px]">
                {ORBIT_SHARDS.map((s) => (
                  <motion.span
                    key={s.id}
                    className="absolute rounded-[1px]"
                    style={{
                      width: s.w,
                      height: s.h,
                      background:
                        "linear-gradient(135deg, #F3E6C0, #C9A84C 50%, #7a6228)",
                      boxShadow: "0 0 14px rgba(201,168,76,0.55)",
                    }}
                    initial={{
                      x: 0,
                      y: 0,
                      opacity: 0,
                      rotate: s.rot,
                      scale: 0.3,
                    }}
                    animate={{
                      x: [0, s.x * 0.55, s.x],
                      y: [0, s.y * 0.55, s.y],
                      opacity: [0, 0.95, 0.35],
                      rotate: [s.rot, s.rot + 60, s.rot + 120],
                      scale: [0.3, 1, 0.75],
                    }}
                    transition={{
                      duration: 2.4,
                      delay: REVEAL + s.delay,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </div>

              {/* Bokeh parçacıklar */}
              <div className="pointer-events-none absolute inset-0 z-0">
                {PARTICLES.map((p) => (
                  <motion.span
                    key={p.id}
                    className={`absolute rounded-full bg-[#E8D5A3]${p.blur ? " blur-[2px]" : ""}`}
                    style={{
                      left: p.left,
                      top: p.top,
                      width: p.sizePx,
                      height: p.sizePx,
                      boxShadow: p.glow,
                    }}
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{
                      opacity: [0, 0.7, 0.4],
                      scale: [0.4, 1, 0.9],
                      x: [0, p.driftX],
                      y: [0, p.driftY],
                    }}
                    transition={{
                      duration: 2.6,
                      delay: REVEAL + 0.15 + p.delay,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </div>

              {/* Logo lockup — çizgiyle aynı anda */}
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6">
                <motion.div
                  className="relative flex flex-col items-center"
                  initial={{ scale: 0.94 }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: 2.8,
                    delay: REVEAL,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <motion.div
                    className="relative"
                    initial={{ opacity: 0, scale: 0.78, filter: "blur(10px)" }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      filter: "blur(0px)",
                    }}
                    transition={{
                      duration: 0.95,
                      delay: REVEAL,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {/* Pulse rings */}
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="absolute left-1/2 top-1/2 rounded-full border border-[#C9A84C]/50"
                        style={{
                          width: "100%",
                          height: "100%",
                          marginLeft: "-50%",
                          marginTop: "-50%",
                        }}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: [0, 0.55, 0], scale: [0.9, 1.55 + i * 0.2] }}
                        transition={{
                          duration: 1.6,
                          delay: REVEAL + 0.1 + i * 0.18,
                          ease: "easeOut",
                        }}
                      />
                    ))}

                    <motion.div
                      className="absolute -inset-8 rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(201,168,76,0.45) 0%, rgba(201,168,76,0.12) 40%, transparent 70%)",
                      }}
                      animate={{ opacity: [0.4, 0.9, 0.55], scale: [0.95, 1.08, 1] }}
                      transition={{
                        duration: 2.2,
                        delay: REVEAL,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                      }}
                    />

                    <img
                      src={company.logo}
                      alt={company.name}
                      className="relative h-[min(46vw,220px)] w-[min(46vw,220px)] rounded-full object-cover shadow-[0_0_90px_rgba(201,168,76,0.5)]"
                    />

                    {/* Metalik parıltı */}
                    <motion.div
                      className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1, delay: REVEAL + 0.45 }}
                    >
                      <motion.div
                        className="absolute -inset-y-6 w-[40%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent"
                        initial={{ x: "-130%" }}
                        animate={{ x: "300%" }}
                        transition={{
                          duration: 1,
                          delay: REVEAL + 0.45,
                          ease: "easeInOut",
                        }}
                      />
                    </motion.div>
                  </motion.div>

                  {/* Yansıma */}
                  <motion.div
                    className="relative mt-1 w-[min(46vw,220px)] origin-top scale-y-[-1]"
                    style={{
                      maskImage:
                        "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 70%)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 70%)",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.42 }}
                    transition={{ duration: 0.8, delay: REVEAL + 0.15 }}
                  >
                    <img
                      src={company.logo}
                      alt=""
                      aria-hidden
                      className="h-[min(46vw,220px)] w-full rounded-full object-cover blur-[1.5px]"
                    />
                  </motion.div>

                  <motion.div
                    className="mt-5 text-center"
                    initial={{ opacity: 0, y: 14, letterSpacing: "0.5em" }}
                    animate={{ opacity: 1, y: 0, letterSpacing: "0.28em" }}
                    transition={{
                      duration: 0.75,
                      delay: REVEAL + 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <p
                      className="text-[clamp(1.4rem,4.6vw,2.1rem)] font-semibold text-transparent"
                      style={{
                        backgroundImage:
                          "linear-gradient(180deg, #F8F0D4 0%, #C9A84C 48%, #8F732E 100%)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        textShadow: "0 0 40px rgba(201,168,76,0.35)",
                      }}
                    >
                      ERKAM
                    </p>
                    <motion.div
                      className="mx-auto mt-3 h-px w-24 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent"
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ duration: 0.55, delay: REVEAL + 0.4 }}
                    />
                    <p className="mt-3 text-[clamp(0.55rem,1.8vw,0.72rem)] tracking-[0.24em] text-[#E8D5A3]/90">
                      MÜHENDİSLİK · MİMARLIK · İNŞAAT
                    </p>
                  </motion.div>
                </motion.div>
              </div>

              {/* Exit */}
              <motion.div
                className="pointer-events-none absolute inset-0 z-30 bg-black"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0, 1] }}
                transition={{
                  duration: DURATION_MS / 1000,
                  times: [0, 0.8, 1],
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
