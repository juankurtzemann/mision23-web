"use client";

import { ScrollReveal } from "./ScrollReveal";
import { SlideIn, ScaleOnScroll, CountUp } from "./ScrollAnimations";
import { CURRENT_PLATES, TOTAL_KM } from "@/lib/provinces";

const headlineStats = [
  { value: 23, suffix: "/23", label: "provincias", sub: "Ushuaia → Rosario" },
  { value: TOTAL_KM, suffix: "+", label: "kilómetros", sub: "23 días al hilo" },
  { value: CURRENT_PLATES, suffix: "+", label: "platos de comida", sub: "y la cuenta sigue" },
];

// Bancos de alimentos y comedores visitados en la ruta
const visited = [
  "Banco de Alimentos de Mendoza",
  "Banco de Alimentos de Santiago del Estero",
  "Banco de Alimentos del Chaco",
  "Banco de Alimentos de Entre Ríos",
  "Banco de Alimentos de Córdoba",
];

export function Victory() {
  return (
    <section id="cierre" className="relative overflow-hidden bg-asfalto">
      {/* Aurora glow accents */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-dorado/8 blur-[180px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[500px] rounded-full bg-celeste/8 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        {/* ── Header ── */}
        <ScaleOnScroll>
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-dorado/40 bg-dorado/10 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-dorado uppercase">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              Misión Cumplida
            </span>
            <h2 className="mt-5 font-heading text-4xl font-900 tracking-tight text-white sm:text-5xl md:text-6xl">
              Lo dijeron imposible.{" "}
              <span className="gradient-text-animated">Lo logramos.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg">
              23 provincias. 23 días. Sin saltarnos ni uno. La bandera firmada por todo el
              país llegó a su destino, y dejamos comida real en cada rincón del camino.
            </p>
          </div>
        </ScaleOnScroll>

        {/* ── Headline stats ── */}
        <ScrollReveal>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {headlineStats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-7 text-center backdrop-blur-sm transition-colors hover:border-dorado/30"
              >
                <div className="font-heading text-4xl font-900 text-dorado sm:text-5xl">
                  <CountUp target={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 font-heading text-sm font-800 uppercase tracking-wider text-white/75">
                  {s.label}
                </div>
                <div className="mt-0.5 text-xs text-white/55">{s.sub}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* ── THE DELIVERY ── */}
        <div className="mt-20 grid items-center gap-10 lg:grid-cols-2">
          <SlideIn from="left">
            <div className="relative">
              <div className="shimmer-border">
                <div className="overflow-hidden rounded-[1.5rem] bg-asfalto-mid">
                  <img
                    src="/images/victory/entrega-bandera.jpg"
                    alt="Juan junto al Presidente de la AFA sosteniendo la bandera firmada por las 23 provincias y la camiseta de la Selección Argentina"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
              </div>
              {/* Floating tag */}
              <div className="absolute -bottom-4 left-4 rounded-xl border border-dorado/30 bg-asfalto/95 px-4 py-2.5 shadow-xl backdrop-blur-sm sm:left-6">
                <div className="font-heading text-lg font-900 text-dorado">La entrega final</div>
                <div className="text-[11px] text-white/65">Hotel de concentración de la Selección</div>
              </div>
            </div>
          </SlideIn>

          <SlideIn from="right">
            <div>
              <span className="inline-block rounded-full bg-celeste/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-celeste">
                La bandera llegó a destino
              </span>
              <h3 className="mt-4 font-heading text-2xl font-900 text-white sm:text-3xl md:text-4xl">
                La bandera de 46 millones, en manos de la Selección
              </h3>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-white/60">
                <p>
                  Una persona por provincia. 23 firmas que representan a todo un país.
                  Esa bandera recorrió más de 15.000 kilómetros y terminó donde tenía que
                  terminar: <strong className="text-white/85">con la Selección Argentina</strong>,
                  de la mano del <strong className="text-white/85">Presidente de la AFA</strong>,
                  en el hotel de concentración del plantel.
                </p>
                <p>
                  No era solo una tela. Era el mensaje de un país entero diciéndoles
                  gracias, de cara al Mundial 2026.
                </p>
              </div>
            </div>
          </SlideIn>
        </div>

        {/* ── THE GIFT ── */}
        <div className="mt-24 grid items-center gap-10 lg:grid-cols-2">
          <SlideIn from="left" className="order-2 lg:order-1">
            <div>
              <span className="inline-block rounded-full bg-dorado/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-dorado">
                El regalo que no tiene precio
              </span>
              <h3 className="mt-4 font-heading text-2xl font-900 text-white sm:text-3xl md:text-4xl">
                La camiseta firmada por el plantel campeón del mundo
              </h3>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-white/60">
                <p>
                  Fuimos a llevar y nos volvimos con un tesoro: la{" "}
                  <strong className="text-white/85">camiseta de la Selección firmada por todo el plantel</strong>.
                  La misma que salió campeona del mundo.
                </p>
                <p>
                  De un pibe de Funes que arrancó esto solo, a tener la firma de cada
                  uno de los campeones en las manos. Eso es Misión 23.
                </p>
              </div>
            </div>
          </SlideIn>

          <SlideIn from="right" className="order-1 lg:order-2">
            <div className="space-y-3">
              {/* Two vertical photos: receiving it + the signed detail */}
              <div className="grid grid-cols-2 gap-3">
                <div className="group aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-asfalto-mid">
                  <img
                    src="/images/victory/remera-regalo-v2.jpg"
                    alt="Juan recibiendo la camiseta de la Selección Argentina firmada por todo el plantel campeón del mundo"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
                <div className="group aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-asfalto-mid">
                  <img
                    src="/images/victory/remera-firmada-v2.jpg"
                    alt="Detalle de la camiseta de la Selección con las firmas de todo el plantel campeón del mundo"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
              </div>
              {/* Caption bar */}
              <div className="flex items-center justify-center gap-2 rounded-2xl border border-dorado/20 bg-dorado/5 px-4 py-3.5 text-center">
                <span className="text-base tracking-[0.18em] text-dorado" aria-hidden="true">★★★</span>
                <span className="text-xs font-bold text-white sm:text-sm">
                  Firmada por todo el plantel campeón del mundo
                </span>
              </div>
            </div>
          </SlideIn>
        </div>

        {/* ── EN EL CAMINO (food banks visited) ── */}
        <div className="mt-24">
          <ScrollReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/60">
                El marcador que más importa
              </span>
              <div className="mt-5 font-heading text-6xl font-900 leading-none text-dorado counter-glow sm:text-7xl md:text-8xl">
                <CountUp target={CURRENT_PLATES} suffix="+" />
              </div>
              <h3 className="mx-auto mt-3 max-w-3xl font-heading text-2xl font-900 text-white sm:text-3xl md:text-4xl">
                platos de comida para chicos de todo el país
              </h3>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/55">
                Cada peso donado se transformó en comida real a través de los{" "}
                <strong className="text-white/85">Bancos de Alimentos de Argentina</strong>. En
                la ruta los visitamos y vimos a dónde llega: comedores como{" "}
                <strong className="text-white/85">La Nueva Esperanza</strong>, en cada rincón del país.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {visited.map((place) => (
                <span
                  key={place}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white/70 transition-colors hover:border-celeste/40 hover:text-white"
                >
                  <svg className="h-4 w-4 flex-shrink-0 text-celeste" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  {place}
                </span>
              ))}
              <span className="inline-flex items-center gap-2 rounded-full border border-dorado/30 bg-dorado/10 px-4 py-2.5 text-sm font-bold text-dorado">
                <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" />
                </svg>
                Comedor La Nueva Esperanza
              </span>
            </div>
          </ScrollReveal>
        </div>

        {/* ── Closing CTA ── */}
        <ScrollReveal>
          <div className="mt-24 overflow-hidden rounded-3xl border border-dorado/20 bg-gradient-to-b from-dorado/10 to-transparent p-8 text-center sm:p-12">
            <h3 className="font-heading text-2xl font-900 text-white sm:text-3xl md:text-4xl">
              La ruta terminó. <span className="text-dorado">El hambre no.</span>
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/55">
              Demostramos que cuando un país se une, las cosas imposibles pasan.
              Cada peso sigue convirtiéndose en un plato de comida. Sumate.
            </p>
            <a
              href="#donar"
              className="animate-glow mt-7 inline-flex items-center gap-2 rounded-full bg-dorado px-8 py-4 text-base font-bold text-asfalto transition-all hover:bg-dorado-light active:scale-95"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Seguí sumando platos
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
