"use client";

import { useEffect, useState } from "react";
import { MISSION_START, MISSION_END } from "@/lib/provinces";
import { HeroSponsorRail } from "./HeroSponsorRail";

const TOTAL_DAYS = 23;

type MissionStatus =
  | { phase: "pre"; daysUntil: number; hours: number; minutes: number; seconds: number }
  | { phase: "active"; day: number; hours: number; minutes: number; seconds: number }
  | { phase: "done" };

/**
 * Mission timer.
 * - Pre-mission (now < MISSION_START): countdown to start.
 * - Active (MISSION_START <= now <= MISSION_END): current day number (1..23)
 *   plus countdown to 23:59 of the current day.
 * - Done (now > MISSION_END): completed.
 */
function useMissionStatus(): MissionStatus {
  const [status, setStatus] = useState<MissionStatus>({ phase: "pre", daysUntil: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    function calc(): MissionStatus {
      const startMs = new Date(MISSION_START).getTime();
      const endMs = new Date(MISSION_END).getTime();
      const now = Date.now();

      if (now < startMs) {
        const diff = startMs - now;
        return {
          phase: "pre",
          daysUntil: Math.floor(diff / 86400000),
          hours: Math.floor((diff % 86400000) / 3600000),
          minutes: Math.floor((diff % 3600000) / 60000),
          seconds: Math.floor((diff % 60000) / 1000),
        };
      }

      if (now > endMs) {
        return { phase: "done" };
      }

      // Day number: floor((now - start) / 1 day) + 1, clamped to [1, TOTAL_DAYS]
      const day = Math.min(TOTAL_DAYS, Math.floor((now - startMs) / 86400000) + 1);

      // Countdown to end of current mission day (23:59 local of day N)
      const endOfTodayMs = startMs + day * 86400000 - 60000; // (start of day N+1) - 1 minute
      const diff = Math.max(0, endOfTodayMs - now);
      return {
        phase: "active",
        day,
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      };
    }

    setStatus(calc());
    const id = setInterval(() => setStatus(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  return status;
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

function DayBadge({ day }: { day: number }) {
  return (
    <div className="flex flex-col items-center">
      <div className="shimmer-border">
        <div className="relative flex flex-col items-center justify-center rounded-[1.75rem] bg-dorado/10 border border-dorado/30 px-8 py-4 sm:px-12 sm:py-5">
          <span className="font-heading text-[10px] font-800 tracking-[0.32em] text-dorado/70 uppercase">
            Día
          </span>
          <span className="font-heading text-5xl font-900 tabular-nums text-dorado sm:text-6xl md:text-7xl leading-none mt-1">
            {day}
          </span>
          <span className="mt-1.5 font-heading text-[10px] font-800 tracking-[0.28em] text-white/45 uppercase">
            de {TOTAL_DAYS}
          </span>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const status = useMissionStatus();
  const isDone = status.phase === "done";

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
        {/* Status badge */}
        {isDone ? (
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-dorado/40 bg-dorado/10 px-4 py-1.5 animate-fade-in">
            <svg className="h-3.5 w-3.5 text-dorado" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            <span className="text-xs font-bold tracking-wider text-dorado uppercase">
              Misión cumplida · 23/23
            </span>
          </div>
        ) : (
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-urgente/40 bg-urgente/10 px-4 py-1.5 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-urgente opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-urgente" />
            </span>
            <span className="text-xs font-bold tracking-wider text-urgente/90 uppercase">
              El reloj ya está corriendo
            </span>
          </div>
        )}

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
            {isDone ? "Bandera entregada a la Selección." : "100.000 platos de comida."}
          </p>
        </div>

        {/* CTAs — above the fold */}
        <div
          className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4"
          style={{ animation: "fade-up 0.7s ease-out 0.45s both" }}
        >
          {isDone ? (
            <>
              <a
                href="#cierre"
                className="animate-glow group relative inline-flex items-center gap-2 rounded-full bg-dorado px-8 py-4 text-base font-bold text-asfalto transition-all hover:bg-dorado-light active:scale-95"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Ver cómo terminó
              </a>
              <a
                href="#donar"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-base font-medium text-white transition-all hover:border-white/40 hover:bg-white/5 active:scale-95"
              >
                Donar platos
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </>
          ) : (
            <>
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
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-base font-medium text-white transition-all hover:border-white/40 hover:bg-white/5 active:scale-95"
              >
                Qué es esto?
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </>
          )}
        </div>

        {/* Mission status: day badge + countdown to end-of-day */}
        <div
          className="mt-7 flex flex-col items-center gap-4"
          style={{ animation: "fade-up 0.7s ease-out 0.6s both" }}
        >
          {status.phase === "pre" && (
            <>
              <div className="flex items-center justify-center gap-3 sm:gap-5">
                <CountdownUnit value={status.daysUntil} label="días" />
                <span className="mt-[-1.5rem] text-2xl font-bold text-white/15">:</span>
                <CountdownUnit value={status.hours} label="horas" />
                <span className="mt-[-1.5rem] text-2xl font-bold text-white/15">:</span>
                <CountdownUnit value={status.minutes} label="min" />
                <span className="mt-[-1.5rem] text-2xl font-bold text-white/15">:</span>
                <CountdownUnit value={status.seconds} label="seg" />
              </div>
              <p className="text-xs font-bold text-white/25 tracking-widest uppercase">
                Faltan para arrancar &middot; Ushuaia &rarr; Rosario
              </p>
            </>
          )}

          {status.phase === "active" && (
            <>
              <DayBadge day={status.day} />
              <div className="flex flex-col items-center gap-2">
                <p className="text-[10px] font-bold text-white/30 tracking-[0.28em] uppercase">
                  Quedan hoy
                </p>
                <div className="flex items-center justify-center gap-2 sm:gap-3">
                  <CountdownUnit value={status.hours} label="horas" />
                  <span className="mt-[-1.5rem] text-2xl font-bold text-white/15">:</span>
                  <CountdownUnit value={status.minutes} label="min" />
                  <span className="mt-[-1.5rem] text-2xl font-bold text-white/15">:</span>
                  <CountdownUnit value={status.seconds} label="seg" />
                </div>
              </div>
            </>
          )}

          {status.phase === "done" && (
            <div className="flex flex-col items-center gap-3 rounded-3xl border border-dorado/40 bg-dorado/10 px-10 py-8 sm:px-14 sm:py-10">
              <span className="font-heading text-[10px] font-800 tracking-[0.32em] text-dorado/70 uppercase">
                Misión completada
              </span>
              <span className="font-heading text-5xl font-900 text-dorado sm:text-6xl">
                23/23
              </span>
              <span className="font-heading text-xs font-800 tracking-[0.28em] text-white/45 uppercase">
                Ushuaia &rarr; Rosario
              </span>
            </div>
          )}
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
