"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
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

  return (
    <section
      className={
        isHome
          ? "relative h-[100dvh] overflow-hidden bg-black supports-[height:100svh]:h-[100svh]"
          : "relative min-h-[72vh] overflow-hidden bg-black"
      }
    >
      {reduced ? (
        <Image
          src={company.aboutImages.site}
          alt="Erkam tanıtım"
          fill
          className="object-cover"
          sizes="100vw"
        />
      ) : (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-contain"
          src={company.promoVideo}
          poster={company.aboutImages.site}
          muted
          playsInline
          loop
          autoPlay
          preload="auto"
          aria-label="Erkam tanıtım videosu"
        />
      )}
    </section>
  );
}
