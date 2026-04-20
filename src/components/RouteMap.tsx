"use client";

import { useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { TOTAL_KM } from "@/lib/provinces";
import { provincePaths } from "@/lib/argentina-paths";

export function RouteMap() {
  const [hovered, setHovered] = useState<string | null>(null);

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
              El orden, las paradas, qué pasa en cada provincia? <strong className="text-text">Eso no se sabe.</strong>{" "}
              Vas a tener que seguir la misión día a día para enterarte.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12">
          <ScrollReveal>
            <div className="relative mx-auto w-full max-w-sm sm:max-w-md">
              <svg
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

                {/* Province shapes — real geographic data */}
                {Object.entries(provincePaths).map(([name, d]) => {
                  const isHovered = hovered === name;
                  return (
                    <path
                      key={name}
                      d={d}
                      className="province-path"
                      fill={isHovered ? "#e8a90e" : "#c8ddf0"}
                      stroke={isHovered ? "#c48d0a" : "#8ab4d4"}
                      strokeWidth={isHovered ? 1.5 : 0.5}
                      strokeLinejoin="round"
                      opacity={isHovered ? 1 : hovered ? 0.4 : 0.88}
                      onMouseEnter={() => setHovered(name)}
                      onMouseLeave={() => setHovered(null)}
                    />
                  );
                })}
              </svg>

              {/* Province name tooltip */}
              {hovered && (
                <div className="absolute top-4 left-4 rounded-xl bg-asfalto px-4 py-2.5 shadow-xl animate-fade-in">
                  <p className="font-heading text-sm font-800 text-dorado">{hovered}</p>
                  <p className="text-[10px] text-white/40">Qué día? Qué pasa acá? Seguí para ver.</p>
                </div>
              )}

              {/* Live tracking badge */}
              <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full border border-celeste/30 bg-white/90 px-3 py-1.5 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-celeste opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-celeste" />
                </span>
                <span className="text-xs font-bold text-text">
                  Tracking en vivo pronto
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
