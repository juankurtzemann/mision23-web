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
            src="/images/victory/bandera-firmada.jpg"
            alt="La bandera de Misión 23 cubierta por las firmas de las 23 provincias"
            className="h-[120%] w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-asfalto/30 via-transparent to-asfalto" />
        </Parallax>

        {/* Floating counter */}
        <div className="absolute bottom-6 left-6 rounded-xl border border-dorado/30 bg-asfalto/80 backdrop-blur-sm px-4 py-3 shadow-xl">
          <div className="font-heading text-2xl font-900 text-dorado">23/23</div>
          <div className="text-xs text-white/60">firmas conseguidas</div>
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
                Esta bandera recorrió más de 15.000 km juntando la firma de nuestro pueblo.
                Una persona por provincia. 23 firmas que representan a 46 millones de argentinos.
              </p>
              <p>
                <strong className="text-white/80">Y llegó a su destino: la Selección Argentina.</strong>{" "}
                Le llevamos el mensaje del país entero de cara al Mundial 2026. Porque
                se merecen un regalo groso después de todo lo que nos dieron.
              </p>
            </div>
          </SlideIn>

          <SlideIn from="right">
            <div className="space-y-4">
              <p className="text-base leading-relaxed text-white/60">
                23 provincias firmaron y la bandera terminó en manos de la Selección,
                de la mano del Presidente de la AFA. Mirá cómo fue la entrega.
              </p>
              <a
                href="#cierre"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-asfalto transition-all hover:shadow-lg hover:shadow-white/10 active:scale-95"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Ver la entrega
              </a>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
