"use client";

import { TIERS, TIER_ORDER, visibleSponsors, type Sponsor, type SponsorTier } from "@/lib/sponsors";

const HEIGHTS: Record<SponsorTier, string> = {
  platino: "h-16",
  oro: "h-7",
  plata: "h-7",
  bronce: "h-6",
  amigos: "h-5",
};

const MAX_WIDTHS: Record<SponsorTier, string> = {
  platino: "max-w-full",
  oro: "max-w-[85px]",
  plata: "max-w-[80px]",
  bronce: "max-w-[80px]",
  amigos: "max-w-[65px]",
};

const OPACITIES: Record<SponsorTier, string> = {
  platino: "opacity-95",
  oro: "opacity-85",
  plata: "opacity-75",
  bronce: "opacity-65",
  amigos: "opacity-50",
};

function RailLogo({ sponsor }: { sponsor: Sponsor }) {
  const heightClass = HEIGHTS[sponsor.tier];
  const opacityClass = OPACITIES[sponsor.tier];
  const maxWidthClass = MAX_WIDTHS[sponsor.tier];

  const inner = sponsor.logo ? (
    <img
      src={sponsor.logo}
      alt={sponsor.name}
      className={`${heightClass} ${maxWidthClass} object-contain ${opacityClass} transition-opacity hover:opacity-100`}
      style={sponsor.logoScale ? { transform: `scale(${sponsor.logoScale})` } : undefined}
      loading="lazy"
    />
  ) : (
    <span
      className={`${opacityClass} px-1 text-center font-heading text-[10px] font-800 leading-tight text-white transition-opacity hover:opacity-100`}
      title={sponsor.name}
    >
      {sponsor.name}
    </span>
  );
  if (sponsor.href) {
    return (
      <a
        href={sponsor.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex w-full items-center justify-center ${heightClass}`}
      >
        {inner}
      </a>
    );
  }
  return (
    <div className={`flex w-full items-center justify-center ${heightClass}`}>
      {inner}
    </div>
  );
}

export function HeroSponsorRail() {
  const visible = visibleSponsors();
  const grouped = TIER_ORDER
    .map((tier) => ({ tier, list: visible.filter((s) => s.tier === tier) }))
    .filter((g) => g.list.length > 0);

  if (grouped.length === 0) return null;

  return (
    <aside
      aria-label="Sponsors"
      className="pointer-events-auto absolute top-1/2 right-6 z-20 hidden w-[120px] -translate-y-1/2 flex-col gap-5 lg:flex xl:right-10"
    >
      <div className="flex items-center gap-2">
        <div className="h-px flex-1 bg-white/15" />
        <span className="font-heading text-[9px] font-800 tracking-wider text-white/45">
          SPONSORS
        </span>
        <div className="h-px flex-1 bg-white/15" />
      </div>

      <div className="flex flex-col gap-5">
        {grouped.map(({ tier, list }) => (
          <div key={tier} className="flex flex-col items-center gap-2.5">
            <span className="font-heading text-[10px] font-800 tracking-[0.18em] text-white/50">
              {TIERS[tier].label.toUpperCase()}
            </span>
            <div className="flex w-full flex-col items-center gap-3">
              {list.map((s) => (
                <RailLogo key={s.id} sponsor={s} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
