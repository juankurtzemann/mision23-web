"use client";

import { useState, useEffect, useRef } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { TOTAL_KM, provinceNames, provinceVideos } from "@/lib/provinces";
import { provincePaths } from "@/lib/argentina-paths";

function dayOf(name: string): number {
  return provinceNames.indexOf(name) + 1;
}

export function RouteMap() {
  const [hovered, setHovered] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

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
      parent.style.transform = `perspective(800px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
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

  function openVideo(name: string) {
    const url = provinceVideos[name];
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  }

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
              Esta fue la ruta completa, en orden.{" "}
              <strong className="text-text">Tocá cualquier provincia</strong>{" "}
              y mirá el vlog de ese día en YouTube.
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
              </defs>

              {Object.entries(provincePaths).map(([name, d]) => {
                const isHovered = hovered === name;
                const hasVideo = !!provinceVideos[name];
                // All provinces were completed → celeste base; hovered pops to dorado to signal "clickable"
                const fill = isHovered ? "#e8a90e" : "#4a9cd9";
                const stroke = isHovered ? "#fff" : "#2d7eb9";

                return (
                  <path
                    key={name}
                    d={d}
                    className="province-path"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isHovered ? 2 : 0.5}
                    strokeLinejoin="round"
                    opacity={isHovered ? 1 : hovered ? 0.45 : 0.92}
                    filter={isHovered ? "url(#glow)" : undefined}
                    onMouseEnter={() => setHovered(name)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => openVideo(name)}
                    style={{ transition: "all 0.3s ease", cursor: hasVideo ? "pointer" : "default" }}
                  />
                );
              })}

              {/* Start marker — Ushuaia */}
              <circle cx={133} cy={787} r={4} fill="#4a9cd9">
                <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx={133} cy={787} r={3} fill="#4a9cd9" />

              {/* End marker — Rosario */}
              <circle cx={238} cy={225} r={4} fill="#e8a90e">
                <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" begin="0.5s" />
                <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" begin="0.5s" />
              </circle>
              <circle cx={238} cy={225} r={3} fill="#e8a90e" />
            </svg>

            {/* Hover tooltip — province + day + watch hint */}
            {hovered && (
              <div className="absolute top-4 left-4 rounded-xl bg-asfalto px-4 py-2.5 shadow-xl animate-fade-in pointer-events-none">
                <p className="font-heading text-sm font-800 text-dorado">{hovered}</p>
                <p className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold text-white/70">
                  <svg className="h-3 w-3 text-dorado" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Día {dayOf(hovered)} · Ver el vlog
                </p>
              </div>
            )}

            {/* Badge */}
            <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full border border-celeste/30 bg-white/90 px-3 py-1.5 shadow-sm">
              <svg className="h-3.5 w-3.5 text-celeste-dark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              <span className="text-xs font-bold text-text">23 días · 23 videos</span>
            </div>
          </div>

          {/* Accessible / clear day index — every day links to its YouTube vlog */}
          <ScrollReveal>
            <div className="mx-auto mt-12 max-w-4xl">
              <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-text-muted">
                Revivilo día por día
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                {provinceNames.map((name, i) => {
                  const url = provinceVideos[name];
                  if (!url) return null;
                  return (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setHovered(name)}
                      onMouseLeave={() => setHovered(null)}
                      className="group flex items-center gap-3 rounded-xl border border-border bg-surface px-3.5 py-2.5 transition-all hover:border-dorado/50 hover:shadow-md hover:shadow-dorado/5 active:scale-[0.98]"
                    >
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-asfalto font-heading text-xs font-900 text-dorado">
                        {i + 1}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold text-text">
                        {name}
                      </span>
                      <svg className="h-4 w-4 flex-shrink-0 text-text-muted transition-colors group-hover:text-dorado" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </a>
                  );
                })}
              </div>
              <p className="mt-5 text-center text-xs text-text-muted">
                Se abren en YouTube (<a href="https://youtube.com/@juankurt" target="_blank" rel="noopener noreferrer" className="font-semibold text-celeste-dark hover:underline">@juankurt</a>)
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
