"use client";

import { ScrollReveal } from "./ScrollReveal";
import { Parallax, SlideIn, ScaleOnScroll } from "./ScrollAnimations";

export function Flag() {
  return (
    <section id="bandera" className="relative overflow-hidden bg-asfalto">
      {/* Full-width parallax hero image */}
      <div className="relative h-[60vh] sm:h-[70vh] overflow-hidden">
        <Parallax speed={-0.2} className="absolute inset-0">
          <img
            src="/images/juan-bandera.jpg"
            alt="Juan sosteniendo la bandera argentina"
            className="h-[120%] w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-asfalto/30 via-transparent to-asfalto" />
        </Parallax>

        {/* Floating counter */}
        <div className="absolute bottom-6 left-6 rounded-xl border border-dorado/30 bg-asfalto/80 backdrop-blur-sm px-4 py-3 shadow-xl">
          <div className="font-heading text-2xl font-900 text-dorado">23</div>
          <div className="text-xs text-white/40">firmas buscadas</div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
        <ScaleOnScroll>
          <div className="text-center">
            <span className="inline-block rounded-full bg-celeste/15 px-4 py-1.5 text-xs font-semibold tracking-wider text-celeste uppercase">
              La Bandera
            </span>
            <h2 className="mt-4 font-heading text-3xl font-900 tracking-tight text-white sm:text-4xl md:text-5xl">
              La Bandera de los{" "}
              <span className="gradient-text-animated">46 Millones</span>
            </h2>
          </div>
        </ScaleOnScroll>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <SlideIn from="left">
            <div className="space-y-4 text-base leading-relaxed text-white/60">
              <p>
                Esta bandera va a recorrer ~10.000 km buscando la firma de nuestro pueblo.
                Una persona por provincia. 23 firmas que representan a 46 millones de argentinos.
              </p>
              <p>
                <strong className="text-white/80">El destino final: la Selección Argentina.</strong>{" "}
                Llevarle el mensaje del país entero para el Mundial 2026. Porque
                se merecen un regalo groso después de todo lo que nos dieron.
              </p>
            </div>
          </SlideIn>

          <SlideIn from="right">
            <div className="space-y-4">
              <p className="text-base leading-relaxed text-white/60">
                Si querés ser la firma de tu provincia, mandame por Instagram tu provincia
                y por qué vos tendrías que firmar.
              </p>
              <a
                href="https://instagram.com/juankurtzemann"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-asfalto transition-all hover:shadow-lg hover:shadow-white/10 active:scale-95"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                Postulame para firmar
              </a>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
