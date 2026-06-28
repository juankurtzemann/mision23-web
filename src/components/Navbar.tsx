"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#cierre", label: "Lo logramos", sectionId: "cierre" },
  { href: "#donar", label: "Donar", sectionId: "donar" },
  { href: "#ruta", label: "Ruta", sectionId: "ruta" },
  { href: "#juan", label: "Juan", sectionId: "juan" },
  { href: "#bandera", label: "Bandera", sectionId: "bandera" },
  { href: "#faq", label: "FAQ", sectionId: "faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const navLinksRef = useRef<Map<string, HTMLAnchorElement>>(new Map());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = links.map((l) => l.sectionId);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      { threshold: [0.1, 0.3, 0.5], rootMargin: "-80px 0px -40% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const updateIndicator = useCallback(() => {
    if (!indicatorRef.current || !activeSection) {
      if (indicatorRef.current) indicatorRef.current.style.opacity = "0";
      return;
    }
    const linkEl = navLinksRef.current.get(activeSection);
    if (!linkEl) return;
    const rect = linkEl.getBoundingClientRect();
    const parentRect = linkEl.parentElement?.getBoundingClientRect();
    if (!parentRect) return;
    indicatorRef.current.style.opacity = "1";
    indicatorRef.current.style.width = `${rect.width}px`;
    indicatorRef.current.style.left = `${rect.left - parentRect.left}px`;
  }, [activeSection]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="mx-auto max-w-7xl px-3 sm:px-5 pt-3 flex items-center justify-between gap-3">
        {/* Left — BAA logo */}
        <a
          href="https://redbda.org.ar"
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto group flex-shrink-0"
        >
          <img
            src="/images/logo-baa-header.png"
            alt="Bancos de Alimentos de Argentina"
            className="h-24 w-auto transition-all duration-300 group-hover:scale-105"
          />
        </a>

        {/* Right island — nav links (desktop) */}
        <div className="pointer-events-auto hidden md:flex items-center gap-0.5 rounded-2xl bg-asfalto/90 backdrop-blur-md border border-white/15 shadow-lg px-2.5 py-2 relative">
          <div
            ref={indicatorRef}
            className="absolute bottom-1.5 h-0.5 bg-dorado rounded-full transition-all duration-300 ease-out opacity-0"
          />
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              ref={(el) => {
                if (el) navLinksRef.current.set(link.sectionId, el);
              }}
              className={cn(
                "relative rounded-xl px-3 py-1.5 text-sm font-medium transition-all duration-200",
                activeSection === link.sectionId
                  ? "text-dorado"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#donar"
            className="ml-1.5 rounded-full bg-dorado px-5 py-1.5 text-sm font-bold text-asfalto transition-all hover:bg-dorado-light hover:shadow-lg hover:shadow-dorado/25 hover:scale-105 active:scale-95"
          >
            Donar ahora
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="pointer-events-auto flex flex-col gap-1.5 rounded-2xl bg-asfalto/90 backdrop-blur-md border border-white/15 shadow-lg p-3.5 md:hidden"
          aria-label="Menu"
        >
          <span className={cn("h-0.5 w-5 bg-white transition-all", open && "translate-y-2 rotate-45")} />
          <span className={cn("h-0.5 w-5 bg-white transition-all", open && "opacity-0")} />
          <span className={cn("h-0.5 w-5 bg-white transition-all", open && "-translate-y-2 -rotate-45")} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "pointer-events-auto mx-3 sm:mx-5 mt-2 rounded-2xl overflow-hidden transition-all duration-300 md:hidden",
          open
            ? "max-h-[28rem] opacity-100 bg-asfalto/95 backdrop-blur-md border border-white/15 shadow-xl"
            : "max-h-0 opacity-0 border-transparent"
        )}
      >
        <div className="flex flex-col gap-1 px-4 py-4">
          <div className="flex items-center justify-center px-2 pb-3 mb-2 border-b border-white/10">
            <a href="https://redbda.org.ar" target="_blank" rel="noopener noreferrer">
              <img src="/images/logo-baa-header.png" alt="Bancos de Alimentos de Argentina" className="h-16 w-auto" />
            </a>
          </div>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-lg px-4 py-3 text-base font-medium transition-colors",
                activeSection === link.sectionId
                  ? "bg-dorado/10 text-dorado border-l-2 border-dorado"
                  : "text-white/90 hover:bg-white/10"
              )}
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
