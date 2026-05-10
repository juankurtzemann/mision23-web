"use client";

import { useEffect, useState } from "react";
import { MISSION_START } from "@/lib/provinces";
import { HeroSponsorRail } from "./HeroSponsorRail";

function useCountdown(target: string) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    function calc() {
      const diff = new Date(target).getTime() - Date.now();
      if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      return {
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      };
    }
    setTime(calc());
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, [target]);

  return time;
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="shimmer-border">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-white/5 sm:h-20 sm:w-20 md:h-24 md:w-24">
          <span className="font-heading text-2xl font-900 tabular-nums text-white sm:text-3xl md:text-4xl">
            {String(value).padStart(2, "0")}
          </span>
        </div>
      </div>
      <span className="mt-2 text-[10px] font-semibold tracking-[0.2em] text-white/40 uppercase">
        {label}
      </span>
    </div>
  );
}

export function Hero() {
  const countdown = useCountdown(MISSION_START);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-asfalto">
      {/* Aurora animated background */}
      <div className="aurora-bg" />

      {/* Orbit rings (decorative) */}
      <div className="orbit-ring w-[500px] h-[500px] top-[-10%] left-[-10%]" />
      <div className="orbit-ring w-[700px] h-[700px] bottom-[-20%] right-[-15%]" style={{ animationDelay: "2s", animationDuration: "8s" }} />

      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(30,45,77,0.4)_70%,rgba(30,45,77,0.8)_100%)]" />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
        {/* Urgency badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-urgente/40 bg-urgente/10 px-4 py-1.5 animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-urgente opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-urgente" />
          </span>
          <span className="text-xs font-bold tracking-wider text-urgente/90 uppercase">
            El reloj ya está corriendo
          </span>
        </div>

        {/* Main title */}
        <h1 className="animate-fade-up font-heading text-shadow-hero">
          <span className="block text-5xl font-900 tracking-tight text-white sm:text-7xl md:text-8xl lg:text-9xl">
            MISIÓN
          </span>
          <span
            className="block text-7xl font-900 tracking-tight sm:text-9xl md:text-[10rem] lg:text-[12rem] leading-none"
            style={{
              backgroundImage: "url(/images/juan-bandera.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "brightness(1.3) contrast(1.1)",
            }}
          >
            23
          </span>
        </h1>

        {/* Hook */}
        <div style={{ animation: "fade-up 0.7s ease-out 0.3s both" }}>
          <p className="mx-auto mt-6 max-w-2xl font-heading text-2xl font-800 text-white sm:text-3xl md:text-4xl">
            23 provincias. 23 días.
          </p>
          <p className="mx-auto mt-2 max-w-2xl font-heading text-2xl font-800 text-dorado sm:text-3xl md:text-4xl">
            100.000 platos de comida.
          </p>
        </div>

        <p
          className="mx-auto mt-4 max-w-lg text-lg font-800 text-white/50 italic sm:text-xl"
          style={{ animation: "fade-up 0.7s ease-out 0.45s both" }}
        >
          &ldquo;Es imposible&rdquo; me dijeron todos. Yo arranqué igual.
        </p>

        {/* Countdown */}
        <div
          className="mt-10 flex items-center justify-center gap-3 sm:gap-5"
          style={{ animation: "fade-up 0.7s ease-out 0.6s both" }}
        >
          <CountdownUnit value={countdown.days} label="días" />
          <span className="mt-[-1.5rem] text-2xl font-bold text-white/15">:</span>
          <CountdownUnit value={countdown.hours} label="horas" />
          <span className="mt-[-1.5rem] text-2xl font-bold text-white/15">:</span>
          <CountdownUnit value={countdown.minutes} label="min" />
          <span className="mt-[-1.5rem] text-2xl font-bold text-white/15">:</span>
          <CountdownUnit value={countdown.seconds} label="seg" />
        </div>

        <p
          className="mt-4 text-xs font-bold text-white/25 tracking-widest uppercase"
          style={{ animation: "fade-up 0.7s ease-out 0.7s both" }}
        >
          Ushuaia &rarr; Rosario &middot; 16 de mayo 2026
        </p>

        {/* CTAs */}
        <div
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          style={{ animation: "fade-up 0.7s ease-out 0.8s both" }}
        >
          <a
            href="#donar"
            className="animate-glow group relative inline-flex items-center gap-2 rounded-full bg-dorado px-8 py-4 text-base font-bold text-asfalto transition-all hover:bg-dorado-light active:scale-95"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            Donar platos
          </a>
          <a
            href="#mision"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-base font-medium text-white transition-all hover:border-white/40 hover:bg-white/5 active:scale-95"
          >
            Qué es esto?
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Vertical sponsor rail (desktop only) */}
      <HeroSponsorRail />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="flex h-8 w-5 items-start justify-center rounded-full border-2 border-white/15 p-1">
          <div className="h-2 w-1 rounded-full bg-white/30 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
