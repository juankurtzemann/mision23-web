"use client";

import { useEffect, useState } from "react";
import { TOTAL_MEALS_GOAL } from "@/lib/provinces";

const CURRENT_PLATES = 450;

const realDonations = [
  { name: "Anónimo", plates: 100 },
  { name: "Anónimo", plates: 10 },
  { name: "Anónimo", plates: 8 },
  { name: "L. Damato", plates: 8 },
  { name: "Anónimo", plates: 15 },
  { name: "Analia G.", plates: 1 },
  { name: "Francisco V.", plates: 5 },
  { name: "Simon M.", plates: 10 },
  { name: "Virginia G.", plates: 1 },
  { name: "Juana F.", plates: 1 },
  { name: "Juan K.", plates: 1 },
];

export function ProgressBar() {
  const [visible, setVisible] = useState(false);
  const [notification, setNotification] = useState<{ name: string; plates: number } | null>(null);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let i = 0;
    const show = () => {
      setNotification(realDonations[i % realDonations.length]);
      i++;
      setTimeout(() => setNotification(null), 3000);
    };
    const id = setInterval(show, 8000);
    const initial = setTimeout(show, 2000);
    return () => { clearInterval(id); clearTimeout(initial); };
  }, []);

  const pct = Math.min((CURRENT_PLATES / TOTAL_MEALS_GOAL) * 100, 100);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-dorado/20 bg-asfalto/95 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:gap-4 sm:px-6">
        {/* Counter */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="font-heading text-lg font-900 tabular-nums text-dorado sm:text-xl">
            {CURRENT_PLATES.toLocaleString("es-AR")}
          </span>
          <span className="text-xs text-white/30">/</span>
          <span className="text-xs text-white/30">
            {TOTAL_MEALS_GOAL.toLocaleString("es-AR")}
          </span>
        </div>

        {/* Bar */}
        <div className="flex-1 h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-dorado to-dorado-light transition-all duration-1000"
            style={{ width: `${Math.max(pct, 0.5)}%` }}
          />
        </div>

        {/* Notification */}
        <div className="hidden min-w-[180px] sm:block">
          {notification ? (
            <div className="animate-fade-in text-xs">
              <span className="font-bold text-dorado">{notification.name}</span>{" "}
              <span className="text-white/50">
                donó {notification.plates} {notification.plates === 1 ? "plato" : "platos"}!
              </span>
            </div>
          ) : (
            <span className="text-xs text-white/30">platos de comida</span>
          )}
        </div>

        {/* CTA */}
        <a
          href="#donar"
          className="flex-shrink-0 rounded-full bg-dorado px-4 py-1.5 text-xs font-bold text-asfalto transition-all hover:bg-dorado-light active:scale-95"
        >
          Donar
        </a>
      </div>
    </div>
  );
}
