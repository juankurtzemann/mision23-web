"use client";

import { ScrollReveal } from "./ScrollReveal";

export function Sponsors() {
  return (
    <section id="sponsors" className="section-padding bg-surface relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center">
            <span className="inline-block rounded-full bg-asfalto/5 px-4 py-1.5 text-xs font-semibold tracking-wider text-text-secondary uppercase">
              Sponsors
            </span>
            <h2 className="mt-4 font-heading text-3xl font-900 tracking-tight text-text sm:text-4xl md:text-5xl">
              Ellos hacen posible que{" "}
              <span className="gradient-text">cada peso vaya a comida</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-text-secondary sm:text-lg">
              Los sponsors financian la logística del viaje. Eso significa que el 100% de lo
              que vos donás se convierte en platos de comida. Ni un peso se desvía.
            </p>
          </div>
        </ScrollReveal>

        {/* Sponsor grid - placeholder slots */}
        <ScrollReveal>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 stagger">
            {/* Main sponsor slot */}
            <div className="col-span-2 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-dorado/30 bg-dorado/5 p-8 text-center sm:row-span-2">
              <div className="rounded-full bg-dorado/10 p-4">
                <svg className="h-10 w-10 text-dorado" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
              </div>
              <h3 className="mt-4 font-heading text-lg font-800 text-dorado-dark">
                Sponsor Principal
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                Espacio reservado
              </p>
            </div>

            {/* Secondary sponsor slots */}
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface-alt p-6 text-center"
              >
                <div className="rounded-full bg-celeste/5 p-3">
                  <svg className="h-6 w-6 text-text-muted/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3H21m-3.75 3H21" />
                  </svg>
                </div>
                <p className="mt-2 text-xs font-medium text-text-muted">
                  Disponible
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* CTA for sponsors */}
        <ScrollReveal>
          <div className="mt-12 rounded-2xl bg-asfalto p-8 text-center sm:p-10">
            <h3 className="font-heading text-xl font-800 text-white sm:text-2xl">
              Tu marca puede ser parte de la historia
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/50">
              Buscamos marcas que quieran asociar sus valores con solidaridad, aventura e
              identidad argentina. Los sponsors hacen posible la logística para que cada peso
              donado vaya a comida.
            </p>
            <a
              href="https://instagram.com/juankurtzemann"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-dorado px-6 py-3 text-sm font-bold text-asfalto transition-all hover:bg-dorado-light hover:shadow-lg hover:shadow-dorado/25 active:scale-95"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
              </svg>
              Quiero ser sponsor
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
