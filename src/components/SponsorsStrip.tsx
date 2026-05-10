"use client";

import { ScrollReveal } from "./ScrollReveal";
import { TIERS, TIER_ORDER, visibleSponsors, type Sponsor, type SponsorTier } from "@/lib/sponsors";

const SIZE: Record<SponsorTier, string> = {
  platino: "h-16 sm:h-20",
  oro: "h-12 sm:h-14",
  plata: "h-10 sm:h-12",
  bronce: "h-9 sm:h-10",
  amigos: "h-7 sm:h-8",
};

const ROW_GAP: Record<SponsorTier, string> = {
  platino: "gap-x-20 gap-y-6 sm:gap-x-32 md:gap-x-40",
  oro: "gap-x-16 gap-y-6 sm:gap-x-24",
  plata: "gap-x-12 gap-y-5 sm:gap-x-16",
  bronce: "gap-x-10 gap-y-5 sm:gap-x-14",
  amigos: "gap-x-8 gap-y-4 sm:gap-x-10",
};

function StripLogo({ sponsor }: { sponsor: Sponsor }) {
  const sizeClass = SIZE[sponsor.tier];

  const inner = sponsor.logo ? (
    <img
      src={sponsor.logo}
      alt={sponsor.name}
      className={`${sizeClass} max-w-[200px] object-contain opacity-90 transition-opacity hover:opacity-100`}
      style={sponsor.logoScale ? { transform: `scale(${sponsor.logoScale})` } : undefined}
      loading="lazy"
    />
  ) : (
    <span className="font-heading text-sm font-800 text-white/75 transition-colors hover:text-white">
      {sponsor.name}
    </span>
  );
  if (sponsor.href) {
    return (
      <a href={sponsor.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
        {inner}
      </a>
    );
  }
  return <div className="flex items-center justify-center">{inner}</div>;
}

export function SponsorsStrip() {
  const visible = visibleSponsors();
  const grouped = TIER_ORDER
    .map((tier) => ({ tier, list: visible.filter((s) => s.tier === tier) }))
    .filter((g) => g.list.length > 0);

  if (grouped.length === 0) return null;

  return (
    <section
      aria-label="Sponsors"
      className="relative overflow-hidden bg-asfalto-mid border-y border-white/5"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <ScrollReveal>
          <div className="text-center">
            <p className="font-heading text-lg font-800 text-white sm:text-xl">
              Las marcas que están con nosotros
            </p>
            <p className="mt-1 text-sm text-white/40">
              Hacen posible la travesía
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 space-y-10 sm:space-y-12">
          {grouped.map(({ tier, list }) => (
            <ScrollReveal key={tier}>
              <div className="flex flex-col items-center">
                <span className="mb-5 font-heading text-[10px] font-800 tracking-[0.32em] text-white/40">
                  {TIERS[tier].label.toUpperCase()}
                </span>
                <div className={`flex flex-wrap items-center justify-center ${ROW_GAP[tier]}`}>
                  {list.map((s) => (
                    <StripLogo key={s.id} sponsor={s} />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
