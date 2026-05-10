"use client";

import { TIERS, TIER_ORDER, visibleSponsors, type Sponsor, type SponsorTier } from "@/lib/sponsors";

const socials = [
  {
    name: "Instagram",
    href: "https://instagram.com/juankurtzemann",
    handle: "@juankurtzemann",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/@juan.kurtzemann",
    handle: "@juan.kurtzemann",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@juankurt",
    handle: "@juankurt",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/juankurtzemann",
    handle: "@juankurtzemann",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

const FOOTER_LOGO_HEIGHT: Record<SponsorTier, string> = {
  platino: "h-[67px]",
  oro: "h-6",
  plata: "h-8",
  bronce: "h-7",
  amigos: "h-5",
};

const FOOTER_MAX_WIDTH: Record<SponsorTier, string> = {
  platino: "max-w-[192px]",
  oro: "max-w-[110px]",
  plata: "max-w-[120px]",
  bronce: "max-w-[110px]",
  amigos: "max-w-[80px]",
};

const FOOTER_ROW_GAP: Record<SponsorTier, string> = {
  platino: "gap-x-12 sm:gap-x-20",
  oro: "gap-x-10 sm:gap-x-14",
  plata: "gap-x-8 sm:gap-x-10",
  bronce: "gap-x-7 sm:gap-x-9",
  amigos: "gap-x-6 sm:gap-x-8",
};

function FooterSponsorChip({ sponsor }: { sponsor: Sponsor }) {
  const heightClass = FOOTER_LOGO_HEIGHT[sponsor.tier];
  const maxWidthClass = FOOTER_MAX_WIDTH[sponsor.tier];
  const inner = sponsor.logo ? (
    <img
      src={sponsor.logo}
      alt={sponsor.name}
      className={`${heightClass} ${maxWidthClass} object-contain opacity-70 transition-opacity hover:opacity-100`}
      style={sponsor.logoScale ? { transform: `scale(${sponsor.logoScale})` } : undefined}
      loading="lazy"
    />
  ) : (
    <span className="font-heading text-xs font-800 text-white/55 transition-colors hover:text-white/85">
      {sponsor.name}
    </span>
  );
  if (sponsor.href) {
    return (
      <a href={sponsor.href} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return <div>{inner}</div>;
}

export function Footer() {
  const visible = visibleSponsors();
  const grouped = TIER_ORDER
    .map((tier) => ({ tier, list: visible.filter((s) => s.tier === tier) }))
    .filter((g) => g.list.length > 0);

  return (
    <footer className="bg-asfalto">
      {/* Sponsors wall — grouped by tier */}
      {grouped.length > 0 && (
        <div className="border-b border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <p className="text-center text-sm text-white/40">
              Gracias a las marcas que hacen posible la travesía
            </p>
            <div className="mt-8 space-y-7">
              {grouped.map(({ tier, list }) => (
                <div key={tier} className="flex flex-col items-center gap-3">
                  <span className="font-heading text-[9px] font-800 tracking-[0.3em] text-white/30">
                    {TIERS[tier].label.toUpperCase()}
                  </span>
                  <div className={`flex flex-wrap items-center justify-center gap-y-4 ${FOOTER_ROW_GAP[tier]}`}>
                    {list.map((s) => (
                      <FooterSponsorChip key={s.id} sponsor={s} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Social strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="text-center">
            <h2 className="font-heading text-2xl font-900 text-white sm:text-3xl">
              Seguí la misión en tiempo real
            </h2>
            <p className="mt-2 text-sm text-white/40">
              No te pierdas ni un kilómetro.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="lift-card flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/70 transition-all hover:border-dorado/30 hover:bg-white/10 hover:text-white"
              >
                {social.icon}
                <span className="font-medium">{social.handle}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-4">
            <span className="font-heading text-sm font-800 text-white/60">
              MISIÓN<span className="text-dorado/60"> 23</span>
            </span>
            <span className="text-xs text-white/20">|</span>
            <span className="text-xs text-white/30">
              Una iniciativa de Juan Ignacio Kurtzemann
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-white/30">
            <span>
              En alianza con BAA
            </span>
            <span className="text-white/20">|</span>
            <a
              href="mailto:kurtzemannjuan@gmail.com"
              className="transition-colors hover:text-white/50"
            >
              kurtzemannjuan@gmail.com
            </a>
          </div>
        </div>
        <div className="mt-4 text-center text-[10px] text-white/15">
          Misión 23 &copy; {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
}
