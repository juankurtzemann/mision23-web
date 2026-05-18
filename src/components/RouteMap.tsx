"use client";

import { useState, useEffect, useRef } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { TOTAL_KM, getCurrentMissionDay, provinceNames } from "@/lib/provinces";
import { provincePaths } from "@/lib/argentina-paths";

type ProvinceState = "past" | "current" | "future";

const PROVINCE_COLORS: Record<ProvinceState, { fill: string; stroke: string; opacity: number }> = {
  past: { fill: "#4a9cd9", stroke: "#2d7eb9", opacity: 0.95 },
  current: { fill: "#e8a90e", stroke: "#b8830a", opacity: 1 },
  future: { fill: "#c8ddf0", stroke: "#8ab4d4", opacity: 0.6 },
};

export function RouteMap() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [clicks, setClicks] = useState<Record<string, number>>({});
  const [easterEgg, setEasterEgg] = useState<string | null>(null);
  const [clickPos, setClickPos] = useState<{ x: number; y: number } | null>(null);
  const [currentDay, setCurrentDay] = useState<number>(0);
  const svgRef = useRef<SVGSVGElement>(null);

  // Compute current day on mount (and re-check every minute in case it ticks over)
  useEffect(() => {
    const update = () => setCurrentDay(getCurrentMissionDay());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  // Map province name → state based on its position in the itinerary (provinceNames is ordered)
  function getProvinceState(name: string): ProvinceState {
    const idx = provinceNames.indexOf(name);
    if (idx === -1 || currentDay === 0) return "future";
    const dayForProvince = idx + 1;
    if (dayForProvince < currentDay) return "past";
    if (dayForProvince === currentDay) return "current";
    return "future";
  }

  // 3D tilt on mouse move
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
    if (newClicks[name] === 3) {
      setEasterEgg(name);
      setTimeout(() => setEasterEgg(null), 2500);
      setClicks({ ...newClicks, [name]: 0 });
    }
  }

  const easterEggMessages: Record<string, string> = {
    "Buenos Aires": "Capital del asado, la pizza y el caos. En ese orden.",
    "Córdoba": "Culiá, las sierras no se negocian.",
    "Santa Fe": "Acá empieza y termina todo. Vamo' Rosario.",
    "Mendoza": "El Aconcagua te mira desde arriba. Literalmente.",
    "Tucumán": "13 repulgues o no es empanada.",
    "Misiones": "La garganta del diablo te espera...",
    "Tierra del Fuego": "Fin del mundo. Principio de la misión.",
    "Salta": "La linda. Lo dicen todos.",
    "Jujuy": "14 colores en una montaña. Posta.",
    "Chubut": "Ballenas, pingüinos, y Juan en auto.",
    "Neuquén": "Dinos? En Argentina? Sí.",
    "Corrientes": "Sapucai!",
    "Chaco": "El calor más bravo del país.",
    "La Pampa": "Existe? Existe. Y tiene secretos.",
    "San Juan": "Barreal bajo las estrellas.",
    "La Rioja": "Talampaya, el cañón argentino.",
    "Catamarca": "Dunas, termas, y vicuñas.",
    "Formosa": "Bañado La Estrella. Google it.",
    "Entre Ríos": "Termas con litio natural. Sí, natural.",
    "Santiago del Estero": "Chacarera y empanadas. La madre de todo.",
    "San Luis": "El secreto mejor guardado de Argentina.",
    "Río Negro": "Bariloche es solo el principio.",
    "Santa Cruz": "Glaciar Perito Moreno. No necesita explicación.",
  };

  return (
    <section id="ruta" className="section-padding bg-surface-alt relative overflow-hidden">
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
              El orden, las paradas, qué pasa en cada provincia?{" "}
              <strong className="text-text">Eso no se sabe.</strong>{" "}
              Vas a tener que seguir la misión día a día para enterarte.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12">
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

              {Object.entries(provincePaths).map(([name, d]) => {
                const isHovered = hovered === name;
                const isEaster = easterEgg === name;
                const state = getProvinceState(name);
                const colors = PROVINCE_COLORS[state];

                // Base fill comes from state; hover/easter override on top
                const fill = isEaster
                  ? "#e8a90e"
                  : isHovered
                    ? state === "current" ? "#ffc232" : state === "past" ? "#5fb0e8" : "#4a9cd9"
                    : colors.fill;
                const stroke = isHovered || isEaster ? "#fff" : colors.stroke;
                const useGlow = state === "current" || isEaster;
                const opacity = isEaster
                  ? 1
                  : isHovered
                    ? 1
                    : hovered
                      ? 0.4
                      : colors.opacity;

                return (
                  <path
                    key={name}
                    d={d}
                    className="province-path"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isHovered || isEaster ? 2 : state === "current" ? 1.5 : 0.5}
                    strokeLinejoin="round"
                    opacity={opacity}
                    filter={useGlow || isHovered ? (isEaster || state === "current" ? "url(#glow-big)" : "url(#glow)") : undefined}
                    onMouseEnter={() => setHovered(name)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={(e) => {
                      const svg = svgRef.current;
                      if (svg) {
                        const rect = svg.getBoundingClientRect();
                        setClickPos({
                          x: e.clientX - rect.left,
                          y: e.clientY - rect.top,
                        });
                      }
                      handleClick(name);
                    }}
                    style={{ transition: "all 0.3s ease" }}
                  />
                );
              })}

              {/* Pulsing start marker — Ushuaia */}
              <circle cx={133} cy={787} r={4} fill="#4a9cd9">
                <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx={133} cy={787} r={3} fill="#4a9cd9" />

              {/* Pulsing end marker — Rosario */}
              <circle cx={238} cy={225} r={4} fill="#e8a90e">
                <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" begin="0.5s" />
                <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" begin="0.5s" />
              </circle>
              <circle cx={238} cy={225} r={3} fill="#e8a90e" />
            </svg>

            {/* Hover tooltip */}
            {hovered && (
              <div className="absolute top-4 left-4 rounded-xl bg-asfalto px-4 py-2.5 shadow-xl animate-fade-in pointer-events-none">
                <p className="font-heading text-sm font-800 text-dorado">{hovered}</p>
                <p className="text-[10px] text-white/40">
                  {easterEggMessages[hovered] ? "Tocá 3 veces..." : "?"}
                </p>
              </div>
            )}

            {/* Easter egg toast — appears near click position */}
            {easterEgg && easterEggMessages[easterEgg] && clickPos && (
              <div
                className="absolute z-10 max-w-[200px] rounded-xl bg-dorado px-4 py-2.5 shadow-xl animate-scale-in pointer-events-none"
                style={{
                  left: `${Math.min(clickPos.x, (svgRef.current?.getBoundingClientRect().width ?? 300) - 210)}px`,
                  top: `${clickPos.y - 50}px`,
                }}
              >
                <p className="text-xs font-bold text-asfalto leading-snug">
                  {easterEggMessages[easterEgg]}
                </p>
              </div>
            )}

            {/* Live tracking badge — shows current province if mission is active */}
            {(() => {
              const isActive = currentDay >= 1 && currentDay <= 23;
              const currentProvince = isActive ? provinceNames[currentDay - 1] : null;
              const dotColor = isActive ? "bg-dorado" : currentDay > 23 ? "bg-celeste" : "bg-celeste";
              const label = isActive
                ? `Hoy en ${currentProvince}`
                : currentDay > 23
                  ? "Misión completada"
                  : "Tracking en vivo pronto";
              return (
                <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full border border-celeste/30 bg-white/90 px-3 py-1.5 shadow-sm animate-breathe">
                  <span className="relative flex h-2 w-2">
                    <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${dotColor} opacity-75`} />
                    <span className={`relative inline-flex h-2 w-2 rounded-full ${dotColor}`} />
                  </span>
                  <span className="text-xs font-bold text-text">{label}</span>
                </div>
              );
            })()}

            {/* Map legend — only shows while mission is active */}
            {currentDay >= 1 && currentDay <= 23 && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-text-secondary">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: "#4a9cd9" }} />
                  Recorridas
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: "#e8a90e" }} />
                  Hoy
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm border border-celeste/40" style={{ backgroundColor: "#c8ddf0" }} />
                  Próximas
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
