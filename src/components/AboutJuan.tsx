"use client";

import { ScrollReveal } from "./ScrollReveal";

export function AboutJuan() {
  return (
    <>
      {/* About section */}
      <section id="juan" className="section-padding bg-surface relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Text side */}
            <div>
              <ScrollReveal>
                <span className="inline-block rounded-full bg-celeste/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-celeste-dark uppercase">
                  Quién soy
                </span>
                <h2 className="mt-4 font-heading text-3xl font-900 tracking-tight text-text sm:text-4xl">
                  Un pibe de 20 que se fue de Argentina{" "}
                  <span className="gradient-text">y volvió para dar una mano.</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-text-secondary">
                  <p>
                    Me llamo Juan, tengo 20 años y soy de Funes, Santa Fe.
                    A los 18 me dieron una beca completa en{" "}
                    <a href="https://tetr.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-celeste-dark underline decoration-celeste/30 underline-offset-2 hover:decoration-celeste transition-colors">
                      TETR College
                    </a>
                    , la universidad #1 en innovación en negocios. Te hace vivir en 8 países
                    diferentes. Fui el primer argentino en entrar.
                  </p>
                  <p>
                    Viví en Dubai, India, Singapur, Malasia, Estados Unidos, Ghana, y
                    obviamente el mejor: Argentina. Conocí gente de 45 países, vi cosas
                    que me volaron la cabeza, y también vi cosas que me rompieron.
                  </p>
                  <p>
                    Y en algún punto entendí algo: <strong className="text-text">irme me enseñó que lo más
                    importante era volver.</strong> Volver y hacer algo por mi país. No desde
                    un escritorio. Desde la ruta, con las manos.
                  </p>
                  <p>
                    A los 15, negado pero convencido por mi viejo, tuve mi primer voluntariado
                    en el Banco de Alimentos Rosario. Ahora, con 20 y 10.000 km por delante,
                    la escala es otra. Pero la idea es la misma:{" "}
                    <strong className="text-text">que nadie se quede sin comer.</strong>
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="https://instagram.com/juankurtzemann"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-5 py-2.5 text-sm font-bold text-white transition-all hover:shadow-lg hover:shadow-pink-500/25 active:scale-95"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    @juankurtzemann
                  </a>
                  <a
                    href="https://youtube.com/@juankurt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-text-secondary transition-all hover:border-red-300 hover:text-red-600 active:scale-95"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    YouTube
                  </a>
                  <a
                    href="https://tiktok.com/@juan.kurtzemann"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-text-secondary transition-all hover:border-text hover:text-text active:scale-95"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                    </svg>
                    TikTok
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Photo side — just the Gondolazo */}
            <ScrollReveal delay={100}>
              <div className="relative overflow-hidden rounded-2xl border border-border shadow-xl">
                <img
                  src="/images/gondolazo.jpg"
                  alt="Juan a los 15 años en el Gondolazo, su primer voluntariado en el Banco de Alimentos Rosario"
                  className="w-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-asfalto/85 to-transparent p-5 pt-12">
                  <p className="font-heading text-sm font-700 text-white">
                    Gondolazo — Banco de Alimentos Rosario
                  </p>
                  <p className="mt-1 text-xs text-white/60">
                    El primer voluntariado de Juan, a los 15 años.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Manifesto video — own full-width section */}
      <section className="bg-asfalto py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-dorado/15 px-4 py-1.5 text-xs font-semibold tracking-wider text-dorado uppercase">
                El Manifiesto
              </span>
              <h2 className="mt-4 font-heading text-2xl font-900 tracking-tight text-white sm:text-3xl">
                Por qué hago esto?
              </h2>
              <p className="mt-3 text-sm text-white/40">
                2 minutos que explican todo.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="mt-8 flex justify-center">
              {/* Phone mockup */}
              <div className="relative w-[280px] sm:w-[300px]">
                {/* Phone frame */}
                <div className="rounded-[2.5rem] border-[6px] border-white/15 bg-black p-1.5 shadow-2xl shadow-black/40">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-24 rounded-b-2xl bg-black z-10" />
                  {/* Screen */}
                  <div className="overflow-hidden rounded-[2rem] bg-black">
                    <iframe
                      src="https://www.instagram.com/p/DUY-uSXgZPq/embed"
                      className="h-[540px] w-full border-0 sm:h-[580px]"
                      loading="lazy"
                      title="Video del manifiesto de Misión 23"
                      allowTransparency
                      allow="encrypted-media"
                    />
                  </div>
                </div>
                {/* Reflection glow */}
                <div className="absolute -inset-4 -z-10 rounded-[3rem] bg-gradient-to-b from-celeste/10 to-dorado/5 blur-2xl" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
