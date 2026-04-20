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
              href="mailto:kurtzemannjuan@gmail.com?subject=Sponsor%20Misi%C3%B3n%2023"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-dorado px-6 py-3 text-sm font-bold text-asfalto transition-all hover:bg-dorado-light hover:shadow-lg hover:shadow-dorado/25 active:scale-95"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              Quiero ser sponsor
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
