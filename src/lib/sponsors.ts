export type SponsorTier = "platino" | "oro" | "plata" | "bronce" | "amigos";

export type Sponsor = {
  id: string;
  name: string;
  tier: SponsorTier;
  /** Path under /public — e.g. "/images/sponsors/tetr.svg". Empty string = render placeholder. */
  logo: string;
  /** Optional external link */
  href?: string;
  /** Optional rubro for "exclusividad de rubro" categorization */
  rubro?: string;
  /**
   * Visual scale multiplier (default 1). Use when the source asset has whitespace
   * around the logo, making it appear smaller than peers at the same render height.
   * Applied via CSS transform: scale() on the rendered img.
   */
  logoScale?: number;
};

export type TierConfig = {
  id: SponsorTier;
  label: string;
  subtitle: string;
  /** Slot capacity. Number = limited. "unlimited" = no limit. */
  capacity: number | "unlimited";
  priceUSD: number;
  /** Visual hint (used as inline color tokens) */
  accent: {
    /** Tailwind text color or CSS hex */
    text: string;
    /** Background tint */
    bg: string;
    /** Border color */
    border: string;
  };
};

export const TIERS: Record<SponsorTier, TierConfig> = {
  platino: {
    id: "platino",
    label: "Platino",
    subtitle: "Exclusividad total de marca",
    capacity: 2,
    priceUSD: 10000,
    accent: {
      text: "text-white",
      bg: "bg-gradient-to-br from-white/10 to-white/[0.02]",
      border: "border-white/40",
    },
  },
  oro: {
    id: "oro",
    label: "Oro",
    subtitle: "Socio estratégico",
    capacity: 3,
    priceUSD: 5000,
    accent: {
      text: "text-dorado",
      bg: "bg-dorado/8",
      border: "border-dorado/35",
    },
  },
  plata: {
    id: "plata",
    label: "Plata",
    subtitle: "Acompañamiento y branding",
    capacity: 5,
    priceUSD: 2000,
    accent: {
      text: "text-text-secondary",
      bg: "bg-white/5",
      border: "border-text-muted/30",
    },
  },
  bronce: {
    id: "bronce",
    label: "Bronce",
    subtitle: "Acompañan la misión",
    capacity: "unlimited",
    priceUSD: 1000,
    accent: {
      text: "text-[#C58E5A]",
      bg: "bg-[#C58E5A]/8",
      border: "border-[#C58E5A]/30",
    },
  },
  amigos: {
    id: "amigos",
    label: "Amigos",
    subtitle: "Impulso solidario",
    capacity: "unlimited",
    priceUSD: 500,
    accent: {
      text: "text-celeste",
      bg: "bg-celeste/5",
      border: "border-celeste/25",
    },
  },
};

export const TIER_ORDER: SponsorTier[] = ["platino", "oro", "plata", "bronce", "amigos"];

/**
 * Sponsors confirmados según el sponsor deck (Misión 23 — Propuesta v2).
 * Para activar el logo real: dropear el archivo en /public/images/sponsors/<slug>.{png|svg}
 * y rellenar el campo `logo` con la ruta. Si `logo` queda vacío se muestra placeholder con el nombre.
 */
export const SPONSORS: Sponsor[] = [
  // PLATINO
  {
    id: "tetr",
    name: "TETR College of Business",
    tier: "platino",
    logo: "/images/sponsors/tetr.png",
    href: "https://www.tetr.com",
    rubro: "Educación",
  },
  {
    id: "grupo-orono",
    name: "Grupo Oroño",
    tier: "platino",
    logo: "/images/sponsors/grupo-orono.png",
    href: "https://www.grupoorono.com.ar",
    rubro: "Salud",
    logoScale: 1.05,
  },

  // ORO
  {
    id: "crucijuegos",
    name: "Crucijuegos",
    tier: "oro",
    logo: "/images/sponsors/crucijuegos.png",
    rubro: "Entretenimiento",
    logoScale: 1.45,
  },

  // PLATA
  // (a confirmar)

  // BRONCE
  { id: "filippini", name: "Filippini Industria Gráfica", tier: "bronce", logo: "/images/sponsors/filippini.png" },
  { id: "rey-del-mate", name: "Rey del Mate", tier: "bronce", logo: "/images/sponsors/rey-del-mate.png" },
  { id: "star-computacion", name: "Star Computación", tier: "bronce", logo: "/images/sponsors/star-computacion.png" },
  { id: "palace-garden", name: "Palace Garden", tier: "bronce", logo: "/images/sponsors/palace-garden.png" },
  { id: "dawer-brokers", name: "Dawer Brokers", tier: "bronce", logo: "/images/sponsors/dawer-brokers.png" },

  // AMIGOS
  { id: "barrancas", name: "Barrancas", tier: "amigos", logo: "/images/sponsors/barrancas.png" },
  { id: "elf", name: "Elf Argentina", tier: "amigos", logo: "/images/sponsors/elf.png" },
  { id: "ortiz-fischer", name: "Ortiz Fischer", tier: "amigos", logo: "/images/sponsors/ortiz-fischer.png" },
];

/**
 * Sponsors that have a logo asset configured.
 * Used by all public-facing components — entries with empty `logo` are hidden
 * until the logo file is added (avoids text placeholders next to real logos).
 */
export function visibleSponsors(): Sponsor[] {
  return SPONSORS.filter((s) => s.logo.trim().length > 0);
}

export function sponsorsByTier(tier: SponsorTier): Sponsor[] {
  return visibleSponsors().filter((s) => s.tier === tier);
}

export function reservedCount(tier: SponsorTier): number {
  return sponsorsByTier(tier).length;
}

export function isSoldOut(tier: SponsorTier): boolean {
  const cfg = TIERS[tier];
  if (cfg.capacity === "unlimited") return false;
  return reservedCount(tier) >= cfg.capacity;
}
