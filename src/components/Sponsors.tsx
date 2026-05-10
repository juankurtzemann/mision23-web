"use client";

import { ScrollReveal } from "./ScrollReveal";
import { TIER_ORDER, visibleSponsors, type Sponsor, type SponsorTier } from "@/lib/sponsors";

const SLOT_SIZE: Record<SponsorTier, string> = {
  platino: "h-60 w-[300px] sm:h-72 sm:w-[440px]",
  oro: "h-24 w-[200px] sm:h-28 sm:w-[260px]",
  plata: "h-20 w-[150px] sm:h-24 sm:w-[190px]",
  bronce: "h-20 w-[140px] sm:h-24 sm:w-[180px]",
  amigos: "h-14 w-[110px] sm:h-16 sm:w-[130px]",
};

const ROW_GAP: Record<SponsorTier, string> = {
  platino: "gap-x-12 gap-y-8 sm:gap-x-20 md:gap-x-24",
  oro: "gap-x-10 gap-y-6 sm:gap-x-16",
  plata: "gap-x-8 gap-y-6",
  bronce: "gap-x-6 gap-y-5",
  amigos: "gap-x-5 gap-y-4",
};

function SponsorCard({ sponsor }: { sponsor: Sponsor }) {
  const inner = sponsor.logo ? (
    <img
      src={sponsor.logo}
      alt={sponsor.name}
      className="max-h-full max-w-full object-contain"
      style={sponsor.logoScale ? { transform: `scale(${sponsor.logoScale})` } : undefined}
      loading="lazy"
    />
  ) : (
    <span className="px-3 text-center font-heading text-sm font-800 text-white/85">
      {sponsor.name}
    </span>
  );

  const sizeClass = SLOT_SIZE[sponsor.tier];
  const wrapperClass = `${sizeClass} flex items-center justify-center transition-opacity hover:opacity-80`;

  if (sponsor.href) {
    return (
      <a href={sponsor.href} target="_blank" rel="noopener noreferrer" className={wrapperClass}>
        {inner}
      </a>
    );
  }
  return <div className={wrapperClass}>{inner}</div>;
}

export function Sponsors() {
  const visible = visibleSponsors();
  const grouped = TIER_ORDER
    .map((tier) => ({ tier, list: visible.filter((s) => s.tier === tier) }))
    .filter((g) => g.list.length > 0);

  if (grouped.length === 0) return null;

  return (
    <section id="sponsors" className="section-padding bg-asfalto relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-dorado/5 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center">
            <span className="inline-block rounded-full bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wider text-white/60 uppercase">
              Sponsors
            </span>
            <h2 className="mt-4 font-heading text-3xl font-900 tracking-tight text-white sm:text-4xl md:text-5xl">
              Las marcas que hacen posible{" "}
              <span className="text-dorado">que cada peso vaya a comida</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/50 sm:text-lg">
              Los sponsors financian la logística del viaje. El 100% de lo que vos donás
              se convierte en platos de comida. Ni un peso se desvía.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 space-y-10">
          {grouped.map(({ tier, list }, idx) => (
            <ScrollReveal key={tier}>
              <div>
                {idx > 0 && <div className="glow-line mb-10" />}
                <div className={`flex flex-wrap items-center justify-center ${ROW_GAP[tier]}`}>
                  {list.map((s) => (
                    <SponsorCard key={s.id} sponsor={s} />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="mt-16 rounded-3xl border border-dorado/20 bg-gradient-to-b from-dorado/10 to-transparent p-8 text-center sm:p-10">
            <h3 className="font-heading text-xl font-800 text-white sm:text-2xl">
              Tu marca puede ser parte de la historia
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/50">
              Buscamos marcas que quieran asociar sus valores con solidaridad, aventura e
              identidad argentina. Los sponsors hacen posible la logística para que cada peso
              donado vaya a comida.
            </p>
            <a
              href="mailto:kurtzemannjuan@gmail.com?subject=Quiero%20ser%20sponsor%20de%20Misi%C3%B3n%2023"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-dorado px-6 py-3 text-sm font-bold text-asfalto transition-all hover:bg-dorado-light hover:shadow-lg hover:shadow-dorado/25 active:scale-95"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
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
