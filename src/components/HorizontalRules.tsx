"use client";

import { useEffect, useRef } from "react";

const rules = [
  {
    number: "01",
    title: "1 Día, 1 Provincia",
    description: "Se desbloquea una provincia por día. Si no llegás antes de las 23:59, no completaste. Así de simple.",
    bg: "from-[#74acdf] to-[#5b9bd5]",
  },
  {
    number: "02",
    title: "La Firma",
    description: "Una persona de cada provincia firma la bandera. Quién firma? Eso lo vas a ver el día que llegue.",
    bg: "from-white to-[#f0f4f8]",
    dark: true,
  },
  {
    number: "03",
    title: "El ADN",
    description: "Completar una actividad típica de la provincia. Sin esto, no se desbloquea. Sin excepciones.",
    bg: "from-[#74acdf] to-[#5b9bd5]",
  },
];

export function HorizontalRules() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const scrollableHeight = rect.height - window.innerHeight;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollableHeight));
      const maxTranslate = track.scrollWidth - track.clientWidth;
      track.style.transform = `translateX(-${progress * maxTranslate}px)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative bg-surface" style={{ height: "250vh" }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h3 className="text-center font-heading text-3xl font-900 tracking-tight text-text sm:text-4xl md:text-5xl">
            Las 3 Reglas <span className="text-urgente">(innegociables)</span>
          </h3>
        </div>

        <div ref={trackRef} className="mt-8 flex gap-6 px-8 transition-none sm:mt-12 sm:gap-8" style={{ willChange: "transform" }}>
          {rules.map((rule) => {
            const isDark = "dark" in rule && rule.dark;
            return (
              <div
                key={rule.number}
                className={`flex h-[340px] w-[85vw] flex-shrink-0 flex-col justify-between rounded-3xl bg-gradient-to-br ${rule.bg} p-8 sm:h-[380px] sm:w-[500px] sm:p-10 ${isDark ? "border border-[#74acdf]/30" : ""}`}
              >
                <div>
                  <span className={`font-heading text-7xl font-900 sm:text-8xl ${isDark ? "text-[#74acdf]/20" : "text-white/20"}`}>
                    {rule.number}
                  </span>
                </div>
                <div>
                  {false && isDark}
                  <h4 className={`font-heading text-2xl font-900 sm:text-3xl ${isDark ? "text-asfalto" : "text-white"}`}>
                    {rule.title}
                  </h4>
                  <p className={`mt-3 text-base leading-relaxed sm:text-lg ${isDark ? "text-asfalto/60" : "text-white/70"}`}>
                    {rule.description}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Extra card: CTA */}
          <div className="flex h-[340px] w-[85vw] flex-shrink-0 flex-col items-center justify-center rounded-3xl border-2 border-dashed border-dorado/30 bg-surface-warm sm:h-[380px] sm:w-[500px]">
            <p className="font-heading text-xl font-800 text-text sm:text-2xl">Lo logra?</p>
            <p className="mt-2 text-sm text-text-secondary">Seguí la misión para enterarte.</p>
            <a
              href="https://instagram.com/juankurtzemann"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-asfalto px-6 py-3 text-sm font-bold text-white transition-all hover:bg-asfalto-mid active:scale-95"
            >
              Seguir a @juankurtzemann
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
