"use client";

import { ScrollReveal } from "./ScrollReveal";

const rules = [
  {
    number: "01",
    title: "1 Día, 1 Provincia",
    description: "Se desbloquea una provincia por día. Si no llegás antes de las 23:59, no completaste. Así de simple.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "La Firma",
    description: "Una persona de cada provincia firma la bandera. Quién firma? Eso lo vas a ver el día que llegue.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "El ADN",
    description: "Completar una actividad típica de la provincia. Sin esto, no se desbloquea. Sin excepciones.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
  },
];

export function Mission() {
  return (
    <section id="mision" className="section-padding bg-surface relative overflow-hidden">
      {/* Decorative number */}
      <div className="absolute -right-10 top-10 font-heading text-[20rem] font-900 leading-none text-text/[0.02] select-none pointer-events-none">
        23
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center">
            <span className="inline-block rounded-full bg-celeste/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-celeste-dark uppercase">
              La Misión
            </span>
            <h2 className="mt-4 font-heading text-3xl font-900 tracking-tight text-text sm:text-4xl md:text-5xl">
              Esto no es un viaje.{" "}
              <span className="gradient-text">Es un desafío.</span>
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mx-auto mt-8 max-w-3xl space-y-4 text-center text-base leading-relaxed text-text-secondary sm:text-lg">
            <p>
              Me fui de Argentina a los 18, viví en 7 países, y en algún momento entendí algo
              que me cambió: <strong className="text-text">mi misión real era volver y ayudar a mi propio país.</strong>
            </p>
            <p className="text-xl font-semibold text-text sm:text-2xl">
              En Argentina hay gente pasando hambre. Y yo no puedo mirar para otro lado.
            </p>
            <p>
              Misión 23 es cruzar las 23 provincias argentinas en 23 días para recaudar{" "}
              <strong className="text-dorado-dark">100.000 platos de comida</strong> junto a Bancos de Alimentos de Argentina.
              Cada día, todo tiene que estar completo antes de las 23:59.
              <strong className="text-text"> Si no se cumple, se ve en cámara.</strong>
            </p>
          </div>
        </ScrollReveal>

        {/* Suspense question */}
        <ScrollReveal>
          <div className="mx-auto mt-8 max-w-md rounded-2xl border border-urgente/20 bg-urgente/5 p-5 text-center">
            <p className="font-heading text-lg font-800 text-text sm:text-xl">
              Lo logra?
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              23 provincias. 10.000 km. Un deadline por día. Las chances son pocas.
            </p>
          </div>
        </ScrollReveal>

        {/* The 3 Rules */}
        <div className="mt-16">
          <ScrollReveal>
            <h3 className="text-center font-heading text-xl font-800 tracking-tight text-text sm:text-2xl">
              Las 3 Reglas <span className="text-urgente">(innegociables)</span>
            </h3>
          </ScrollReveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {rules.map((rule, i) => (
              <ScrollReveal key={rule.number} delay={i * 100}>
                <div className="tilt-card glow-card relative rounded-2xl border border-border bg-white p-6 sm:p-8">
                  <div className="absolute -top-3 left-6 rounded-full bg-asfalto px-3 py-1 text-xs font-bold text-dorado tracking-wider">
                    REGLA {rule.number}
                  </div>
                  <div className="mb-4 inline-flex rounded-xl bg-celeste/10 p-3 text-celeste-dark">
                    {rule.icon}
                  </div>
                  <h4 className="font-heading text-lg font-800 text-text">
                    {rule.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {rule.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Stats strip */}
        <ScrollReveal>
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { value: "23", label: "Provincias" },
              { value: "23", label: "Días" },
              { value: "10.000", label: "Kilómetros" },
              { value: "100.000", label: "Platos" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="group rounded-2xl bg-asfalto p-5 text-center transition-all hover:bg-asfalto-mid sm:p-6"
              >
                <div className="font-heading text-2xl font-900 text-dorado transition-transform group-hover:scale-110 sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium tracking-wider text-white/50 uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
