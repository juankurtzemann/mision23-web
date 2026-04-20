"use client";

import { useState, useEffect, useRef } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { TOTAL_KM } from "@/lib/provinces";
import { provincePaths } from "@/lib/argentina-paths";

const provinceList = Object.keys(provincePaths);

export function RouteMap() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [litCount, setLitCount] = useState(0);
  const [clicks, setClicks] = useState<Record<string, number>>({});
  const [easterEgg, setEasterEgg] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Scroll-driven province reveal: provinces light up as you scroll
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
      const count = Math.floor(progress * provinceList.length);
      setLitCount(count);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Subtle 3D tilt on mouse move
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const parent = svg.parentElement;
    if (!parent) return;

    const onMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      parent.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    };
    const onLeave = () => {
      parent.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg)";
    };

    parent.addEventListener("mousemove", onMove);
    parent.addEventListener("mouseleave", onLeave);
    return () => {
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  function handleClick(name: string) {
    const newClicks = { ...clicks, [name]: (clicks[name] || 0) + 1 };
    setClicks(newClicks);

    // Easter egg: click same province 3 times
    if (newClicks[name] === 3) {
      setEasterEgg(name);
      setTimeout(() => setEasterEgg(null), 2500);
    }
  }

  const easterEggMessages: Record<string, string> = {
    "Buenos Aires": "Aguante el fernet... ah no, eso es Córdoba",
    "Córdoba": "Fernet y Coca. No se discute.",
    "Santa Fe": "Acá empieza y termina todo. Vamo' Rosario.",
    "Mendoza": "Vino a las 10am? No juzgamos.",
    "Tucumán": "13 repulgues o no es empanada.",
    "Misiones": "La garganta del diablo te espera...",
    "Tierra del Fuego": "Fin del mundo. Principio de la misión.",
    "Salta": "La linda. Lo dicen todos.",
    "Jujuy": "14 colores en una montaña. Posta.",
    "Chubut": "Ballenas, pingüinos, y Juan en auto.",
    "Neuquén": "Dinos? En Argentina? Sí.",
    "Corrientes": "Sapucai! 🎵",
  };

  return (
    <section
      id="ruta"
      ref={sectionRef}
      className="relative bg-surface-alt overflow-hidden"
      style={{ minHeight: "200vh" }}
    >
      <div className="sticky top-0 flex min-h-screen flex-col justify-center py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-celeste/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-celeste-dark uppercase">
                La Ruta
              </span>
              <h2 className="mt-4 font-heading text-3xl font-900 tracking-tight text-text sm:text-4xl md:text-5xl">
                {TOTAL_KM.toLocaleString("es-AR")} km.{" "}
                <span className="gradient-text">23 provincias.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-text-secondary sm:text-lg">
                Scrolleá para ir desbloqueando el mapa.{" "}
                <strong className="text-text">El orden real? Eso no se sabe.</strong>
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr,300px]">
            {/* Map with 3D tilt */}
            <div
              className="relative mx-auto w-full max-w-sm sm:max-w-md transition-transform duration-200 ease-out"
              style={{ transformStyle: "preserve-3d" }}
            >
              <svg
                ref={svgRef}
                viewBox="0 0 362 793"
                className="w-full drop-shadow-xl"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="glow-big">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {Object.entries(provincePaths).map(([name, d], index) => {
                  const isLit = index < litCount;
                  const isHovered = hovered === name;
                  const isEaster = easterEgg === name;

                  return (
                    <path
                      key={name}
                      d={d}
                      className="province-path"
                      fill={
                        isEaster
                          ? "#e8a90e"
                          : isHovered
                          ? "#4a9cd9"
                          : isLit
                          ? "#75b8e7"
                          : "#dce8f0"
                      }
                      stroke={isHovered || isEaster ? "#fff" : isLit ? "#4a9cd9" : "#b0c8db"}
                      strokeWidth={isHovered || isEaster ? 2 : 0.5}
                      strokeLinejoin="round"
                      opacity={isHovered || isEaster ? 1 : isLit ? 0.9 : 0.5}
                      filter={isEaster ? "url(#glow-big)" : isHovered ? "url(#glow)" : undefined}
                      onMouseEnter={() => setHovered(name)}
                      onMouseLeave={() => setHovered(null)}
                      onClick={() => handleClick(name)}
                      style={{
                        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                        transitionDelay: isLit ? `${index * 30}ms` : "0ms",
                      }}
                    />
                  );
                })}

                {/* Pulsing start marker */}
                <circle cx={150} cy={792} r={4} fill="#4a9cd9">
                  <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx={150} cy={792} r={3} fill="#4a9cd9" />

                {/* Pulsing end marker */}
                <circle cx={272} cy={295} r={4} fill="#e8a90e">
                  <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" begin="0.5s" />
                  <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" begin="0.5s" />
                </circle>
                <circle cx={272} cy={295} r={3} fill="#e8a90e" />
              </svg>

              {/* Hover tooltip */}
              {hovered && (
                <div className="absolute top-4 left-4 rounded-xl bg-asfalto px-4 py-2.5 shadow-xl animate-fade-in pointer-events-none">
                  <p className="font-heading text-sm font-800 text-dorado">{hovered}</p>
                  <p className="text-[10px] text-white/40">Tocá 3 veces para un easter egg</p>
                </div>
              )}

              {/* Easter egg toast */}
              {easterEgg && easterEggMessages[easterEgg] && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-xl bg-dorado px-5 py-3 shadow-xl animate-scale-in">
                  <p className="text-sm font-bold text-asfalto text-center whitespace-nowrap">
                    {easterEggMessages[easterEgg]}
                  </p>
                </div>
              )}

              {/* Live tracking badge */}
              <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full border border-celeste/30 bg-white/90 px-3 py-1.5 shadow-sm animate-breathe">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-celeste opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-celeste" />
                </span>
                <span className="text-xs font-bold text-text">
                  Tracking en vivo pronto
                </span>
              </div>
            </div>

            {/* Province counter + progress */}
            <div className="hidden lg:block space-y-4 text-center">
              <div className="rounded-2xl bg-asfalto p-6">
                <div className="font-heading text-5xl font-900 tabular-nums text-dorado counter-glow">
                  {litCount}
                </div>
                <div className="mt-1 text-xs text-white/40 font-medium tracking-wider uppercase">
                  / 23 desbloqueadas
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-celeste to-dorado transition-all duration-500"
                    style={{ width: `${(litCount / 23) * 100}%` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-white p-4 text-left">
                <p className="text-xs font-bold text-text-muted tracking-wider uppercase mb-2">
                  Leyenda
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-sm bg-[#75b8e7]" />
                    <span className="text-xs text-text-secondary">Desbloqueada</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-sm bg-[#dce8f0]" />
                    <span className="text-xs text-text-secondary">Por desbloquear</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-sm bg-[#4a9cd9]" />
                    <span className="text-xs text-text-secondary">Hover</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-sm bg-[#e8a90e]" />
                    <span className="text-xs text-text-secondary">Easter egg!</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
