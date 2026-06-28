"use client";

import { ScrollReveal } from "./ScrollReveal";

const steps = [
  {
    number: "01",
    title: "Rescate",
    description: "Recuperan alimentos de empresas, supermercados y productores que perdieron valor comercial pero son 100% aptos para consumo. Comida que iría a la basura se transforma en nutrición.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Clasificación",
    description: "Miles de voluntarios clasifican y verifican la calidad nutricional de cada producto. Solo lo que está en condiciones llega a las familias.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Distribución",
    description: "Se entrega a comedores, merenderos, hogares de niños, centros comunitarios y familias en situación de vulnerabilidad en todo el país.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.149-.504 1.149-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-3.5a3.001 3.001 0 00-2.592 1.5M17.25 18.75h-6M12.87 9.75a2.999 2.999 0 00-2.592 1.5H3.375" />
      </svg>
    ),
  },
];

const impactStats = [
  { value: "+20", label: "bancos en todo el país" },
  { value: "1M+", label: "platos entregados por año" },
  { value: "800+", label: "organizaciones sociales asistidas" },
  { value: "100%", label: "trazabilidad en cada donación" },
];

export function FoodBanks() {
  return (
    <section id="bancos" className="section-padding bg-surface-warm relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center">
            <span className="inline-block rounded-full bg-dorado/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-dorado-dark uppercase">
              Misión 100% Solidaria
            </span>

            {/* BAA Logos */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
              <img src="/images/baa-logo.png" alt="Bancos de Alimentos de Argentina" className="h-16 w-auto sm:h-20" />
              <img src="/images/baa-globe.png" alt="Por un país sin Hambre" className="h-16 w-auto rounded-full sm:h-20" />
              <img src="/images/juntos-nutrimos.png" alt="Juntos nutrimos a personas y al planeta" className="h-16 w-auto rounded-full sm:h-20" />
            </div>

            <h2 className="mt-6 font-heading text-3xl font-900 tracking-tight text-text sm:text-4xl md:text-5xl">
              En alianza con{" "}
              <span className="text-dorado-dark">Bancos de Alimentos de Argentina</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* What is BAA */}
        <ScrollReveal>
          <div className="mx-auto mt-8 max-w-3xl space-y-4 text-center text-base leading-relaxed text-text-secondary sm:text-lg">
            <p>
              Bancos de Alimentos de Argentina (BAA) es una <strong className="text-text">organización sin fines de lucro</strong> que
              agrupa a más de 20 bancos de alimentos en todo el país. Forman parte de{" "}
              <strong className="text-text">The Global FoodBanking Network</strong>, la red mundial de bancos
              de alimentos presente en más de 40 países.
            </p>
            <p>
              Cada año rescatan y distribuyen <strong className="text-text">millones de platos de comida</strong> que
              llegan a comedores, merenderos, hogares de niños y familias en situación de vulnerabilidad.
              Trabajan con más de 800 organizaciones sociales y llegan a cada rincón de Argentina.
            </p>
            <p>
              Durante la ruta visitamos sus bancos en{" "}
              <strong className="text-text">Mendoza, Santiago del Estero, Chaco, Entre Ríos y Córdoba</strong>,
              y comedores como <strong className="text-text">La Nueva Esperanza</strong>. Vimos con nuestros
              propios ojos a dónde llega cada peso donado.
            </p>
          </div>
        </ScrollReveal>

        {/* Impact stats removed — data needs verification */}

        {/* How it works */}
        <div className="mx-auto mt-16 max-w-md glow-line" />
        <ScrollReveal>
          <h3 className="mt-12 text-center font-heading text-xl font-800 text-text sm:text-2xl">
            Cómo funciona?
          </h3>
        </ScrollReveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {steps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 100}>
              <div className="frosted-card relative rounded-2xl p-6 text-center sm:p-8">
                {i < steps.length - 1 && (
                  <div className="absolute right-0 top-1/2 hidden h-0.5 w-6 translate-x-full bg-dorado/20 sm:block" />
                )}
                <div className="mx-auto inline-flex rounded-xl bg-dorado/10 p-3 text-dorado-dark">
                  {step.icon}
                </div>
                <div className="mt-3 text-xs font-bold tracking-widest text-dorado-dark/40 uppercase">
                  Paso {step.number}
                </div>
                <h4 className="mt-2 font-heading text-lg font-800 text-text">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Why trust */}
        <ScrollReveal>
          <div className="mt-12 rounded-2xl bg-asfalto p-6 sm:p-8">
            <h3 className="font-heading text-xl font-800 text-white sm:text-2xl">
              Por qué podés confiar?
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "ONG auditada y certificada",
                  desc: "BAA opera como organización sin fines de lucro con auditorías regulares y rendición de cuentas pública.",
                },
                {
                  title: "Donaciones 100% trazables",
                  desc: "Cada peso se registra, se audita y se convierte en alimentos con trazabilidad completa de origen a destino.",
                },
                {
                  title: "Juan no toca la plata",
                  desc: "Las donaciones van directo a la cuenta de ASOCIACION CIVIL BAR (CUIT 30-71209490-3). Juan no tiene acceso.",
                },
                {
                  title: "Red internacional",
                  desc: "Parte de The Global FoodBanking Network, con los mismos estándares que bancos de alimentos en 40+ países.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-3 rounded-xl bg-white/5 p-4">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-dorado" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                  <div>
                    <h4 className="text-sm font-bold text-white/80">{item.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-white/40">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/docs/BAR_Mision_23.pdf"
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full border border-dorado/30 px-5 py-2.5 text-sm font-semibold text-dorado transition-colors hover:bg-dorado/10"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                Ver carta de aval
              </a>
              <a
                href="https://redbda.org.ar/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-dorado px-5 py-2.5 text-sm font-bold text-asfalto transition-all hover:bg-dorado-light active:scale-95"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                Conocé Bancos de Alimentos de Argentina
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
