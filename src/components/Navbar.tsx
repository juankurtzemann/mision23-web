"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#mision", label: "La Misión" },
  { href: "#donar", label: "Donar" },
  { href: "#ruta", label: "Ruta" },
  { href: "#juan", label: "Juan" },
  { href: "#bandera", label: "Bandera" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "glass border-b border-white/10 shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between sm:h-20">
          <a href="#" className="flex items-center gap-3">
            <span className="font-heading text-xl font-900 tracking-tight text-white">
              MISIÓN<span className="text-dorado"> 23</span>
            </span>
            <span className="hidden h-5 w-px bg-white/20 sm:block" />
            <img src="/images/baa-logo.png" alt="BAA" className="hidden h-7 w-auto opacity-70 sm:block" />
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#donar"
              className="ml-3 rounded-full bg-dorado px-5 py-2 text-sm font-bold text-asfalto transition-all hover:bg-dorado-light hover:shadow-lg hover:shadow-dorado/25"
            >
              Donar ahora
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="flex flex-col gap-1.5 md:hidden"
            aria-label="Menu"
          >
            <span
              className={cn(
                "h-0.5 w-6 bg-white transition-all",
                open && "translate-y-2 rotate-45"
              )}
            />
            <span
              className={cn(
                "h-0.5 w-6 bg-white transition-all",
                open && "opacity-0"
              )}
            />
            <span
              className={cn(
                "h-0.5 w-6 bg-white transition-all",
                open && "-translate-y-2 -rotate-45"
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "glass overflow-hidden border-t border-white/10 transition-all duration-300 md:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col gap-1 px-4 py-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-3 text-base font-medium text-white/90 transition-colors hover:bg-white/10"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#donar"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-dorado py-3 text-center text-base font-bold text-asfalto"
          >
            Donar ahora
          </a>
        </div>
      </div>
    </nav>
  );
}
