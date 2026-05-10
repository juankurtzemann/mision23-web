"use client";

import { sponsorsByTier, type Sponsor } from "@/lib/sponsors";

function SponsorLine({ sponsor, size }: { sponsor: Sponsor; size: "lg" | "md" }) {
  const heightClass = size === "lg" ? "h-20 sm:h-24" : "h-6 sm:h-8";
  const maxWidthClass = size === "lg" ? "max-w-[280px]" : "max-w-[150px]";
  const inner = sponsor.logo ? (
    <img
      src={sponsor.logo}
      alt={sponsor.name}
      className={`${heightClass} ${maxWidthClass} object-contain opacity-90 transition-opacity hover:opacity-100`}
      style={sponsor.logoScale ? { transform: `scale(${sponsor.logoScale})` } : undefined}
      loading="lazy"
    />
  ) : (
    <span className={`font-heading font-900 text-white/85 transition-colors hover:text-white ${size === "lg" ? "text-base sm:text-lg" : "text-sm sm:text-base"}`}>
      {sponsor.name}
    </span>
  );
  if (sponsor.href) {
    return (
      <a href={sponsor.href} target="_blank" rel="noopener noreferrer" className="block">
        {inner}
      </a>
    );
  }
  return <div className="block">{inner}</div>;
}

export function PresentedBy() {
  const platino = sponsorsByTier("platino");
  const oro = sponsorsByTier("oro");

  if (platino.length === 0 && oro.length === 0) return null;

  return (
    <section
      aria-label="Sponsors principales"
      className="relative border-y border-white/10 bg-asfalto"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col items-center gap-7 sm:gap-9">
          {platino.length > 0 && (
            <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-12">
              <span className="font-heading text-sm font-800 text-dorado">
                Presentado por
              </span>
              <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:gap-x-14">
                {platino.map((s) => (
                  <SponsorLine key={s.id} sponsor={s} size="lg" />
                ))}
              </div>
            </div>
          )}

          {oro.length > 0 && (
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-10">
              <span className="font-heading text-xs font-800 tracking-wider text-white/55 uppercase">
                En colaboración con
              </span>
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-12">
                {oro.map((s) => (
                  <SponsorLine key={s.id} sponsor={s} size="md" />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
