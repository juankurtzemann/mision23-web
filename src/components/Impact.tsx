"use client";

import { useState, useEffect, useRef } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { TOTAL_MEALS_GOAL, CURRENT_PLATES, donationData } from "@/lib/provinces";

function AnimatedCounter({ target, duration = 2500 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          function step(now: number) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <div ref={ref} className="font-heading text-5xl font-900 tabular-nums text-dorado counter-glow sm:text-6xl md:text-7xl">
      {count.toLocaleString("es-AR")}
    </div>
  );
}

const FULL_DATA_BLOCK = `BAR
Titular: Asociacion Civil BAR
Alias: ${donationData.alias.toLowerCase()}
CUIT: ${donationData.cuit}
${donationData.bank}
CBU: ${donationData.cbu}`;

type CopyStatus = "idle" | "copied" | "manual";

/**
 * Copies text and returns true if the modern Clipboard API confirmed success.
 * Used both for the actual copy AND for diagnostics if it fails.
 */
function tryNativeCopy(text: string): Promise<boolean> {
  if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
    return Promise.resolve(false);
  }
  return navigator.clipboard.writeText(text)
    .then(() => true)
    .catch((err) => {
      console.warn("[mision23] navigator.clipboard.writeText rejected:", err);
      return false;
    });
}

/**
 * Selects text inside a textarea and tries execCommand as a sync fallback.
 * Even if execCommand returns false, the text stays visually selected so the
 * user can hit Cmd/Ctrl+C as a last resort.
 */
function selectAndExecCopy(text: string): { selected: boolean; copied: boolean } {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "50%";
    ta.style.left = "50%";
    ta.style.transform = "translate(-50%, -50%)";
    ta.style.opacity = "0";
    ta.style.pointerEvents = "none";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (err) {
      console.warn("[mision23] execCommand threw:", err);
    }

    document.body.removeChild(ta);
    return { selected: true, copied };
  } catch (err) {
    console.warn("[mision23] selectAndExecCopy crashed:", err);
    return { selected: false, copied: false };
  }
}

export function Impact() {
  const [aliasStatus, setAliasStatus] = useState<CopyStatus>("idle");
  const [dataStatus, setDataStatus] = useState<CopyStatus>("idle");

  /**
   * Bulletproof copy strategy:
   * 1. Try modern Clipboard API
   * 2. Try execCommand
   * 3. If both fail, fall back to window.prompt() — native browser dialog
   *    that the user can copy from with Cmd+C. It LOOKS less polished but it
   *    is impossible to break.
   */
  function copyText(text: string, setStatus: (s: CopyStatus) => void) {
    console.log("[mision23] copyText called with:", text.slice(0, 30) + "…");

    // Try sync execCommand path first (uses the active user gesture)
    const exec = selectAndExecCopy(text);
    if (exec.copied) {
      console.log("[mision23] execCommand path: OK");
      setStatus("copied");
      setTimeout(() => setStatus("idle"), 2500);
      void tryNativeCopy(text); // also mirror to modern clipboard
      return;
    }

    // execCommand failed — try modern API
    tryNativeCopy(text).then((ok) => {
      if (ok) {
        console.log("[mision23] navigator.clipboard path: OK");
        setStatus("copied");
        setTimeout(() => setStatus("idle"), 2500);
        return;
      }

      console.warn("[mision23] Both APIs failed — falling back to prompt()");
      setStatus("manual");
      setTimeout(() => setStatus("idle"), 6000);

      // Nuclear fallback: native browser prompt with the text pre-filled.
      // The user can Cmd+C, Ctrl+C, or use the browser's copy menu.
      try {
        window.prompt("Copiá el texto (Cmd+C / Ctrl+C):", text);
      } catch (err) {
        console.error("[mision23] Even prompt() failed:", err);
      }
    });
  }

  function copyAlias() {
    copyText(donationData.alias, setAliasStatus);
  }

  function copyAllData() {
    copyText(FULL_DATA_BLOCK, setDataStatus);
  }

  // Derived booleans for the UI
  const aliasCopied = aliasStatus === "copied";
  const aliasManual = aliasStatus === "manual";
  const dataCopied = dataStatus === "copied";
  const dataManual = dataStatus === "manual";

  return (
    <section id="donar" className="section-padding relative overflow-hidden bg-asfalto">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-dorado/5 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center">
            <span className="inline-block rounded-full bg-dorado/15 px-4 py-1.5 text-xs font-semibold tracking-wider text-dorado uppercase">
              Impacto Real
            </span>
            <h2 className="mt-4 font-heading text-3xl font-900 tracking-tight text-white sm:text-4xl md:text-5xl">
              Cada peso = <span className="text-dorado">comida real</span> para alguien
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/40 sm:text-lg">
              No es una metáfora. Tu transferencia se convierte literalmente en un plato de comida
              a través de Bancos de Alimentos de Argentina.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Counter card */}
          <ScrollReveal>
            <div className="shimmer-border">
              <div className="rounded-[1.5rem] bg-asfalto-mid p-8 text-center sm:p-10">
                <p className="text-sm font-bold tracking-[0.2em] text-white/30 uppercase">
                  Meta
                </p>
                <div className="mt-4">
                  <AnimatedCounter target={TOTAL_MEALS_GOAL} />
                </div>
                <p className="mt-1 font-heading text-lg font-700 text-white/50">
                  platos de comida
                </p>

                {/* Current progress */}
                <div className="mt-6 rounded-xl bg-white/5 border border-white/10 p-4">
                  <p className="text-xs font-bold tracking-wider text-white/30 uppercase">
                    Llevamos
                  </p>
                  <div className="mt-1 font-heading text-3xl font-900 text-dorado">
                    {CURRENT_PLATES.toLocaleString("es-AR")}
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-dorado to-dorado-light" style={{ width: `${(CURRENT_PLATES / TOTAL_MEALS_GOAL * 100).toFixed(2)}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-white/25">
                    1 plato &asymp; $1.000 ARS
                  </p>
                </div>

                {/* Urgency strip */}
                <div className="mt-4 rounded-xl bg-urgente/10 border border-urgente/20 px-4 py-3">
                  <p className="text-sm font-bold text-urgente/80">
                    La meta es ambiciosa. Necesitamos que cada persona que lea esto haga algo.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Donate card */}
          <ScrollReveal delay={150}>
            <div className="border-beam rounded-3xl border border-dorado/25 bg-gradient-to-b from-dorado/10 to-transparent p-8 sm:p-10">
              <h3 className="font-heading text-xl font-800 text-white sm:text-2xl">
                Donar es una transferencia
              </h3>
              <p className="mt-2 text-sm text-white/40">
                Copiá el alias, transferí, listo. El 100% va a Bancos de Alimentos de Argentina.
              </p>

              {/* Alias box */}
              <button
                onClick={copyAlias}
                className="group mt-6 flex w-full items-center justify-between rounded-2xl border border-dorado/30 bg-asfalto px-6 py-5 transition-all hover:border-dorado/60 hover:shadow-lg hover:shadow-dorado/10"
              >
                <div className="text-left">
                  <div className="text-[10px] font-bold text-white/30 uppercase tracking-[0.15em]">
                    Alias para donar
                  </div>
                  <div className="mt-1 font-heading text-2xl font-900 text-dorado sm:text-3xl">
                    {donationData.alias}
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-dorado/20 text-dorado transition-colors group-hover:bg-dorado group-hover:text-asfalto">
                  {aliasCopied ? (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                    </svg>
                  )}
                </div>
              </button>
              {aliasCopied && (
                <p className="mt-2 text-center text-sm font-bold text-dorado animate-fade-in">
                  Alias copiado!
                </p>
              )}
              {aliasManual && (
                <p className="mt-2 text-center text-sm font-bold text-celeste animate-fade-in">
                  Apretá Cmd+C (o Ctrl+C) para copiar
                </p>
              )}

              {/* Bank details */}
              <div className="mt-6 space-y-2 rounded-xl bg-white/5 p-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/30">Titular</span>
                  <span className="font-medium text-white/60">{donationData.entity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/30">Banco</span>
                  <span className="font-medium text-white/60">{donationData.bank}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/30">CUIT</span>
                  <span className="font-mono text-xs text-white/60">{donationData.cuit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/30">CBU</span>
                  <span className="font-mono text-xs text-white/60">{donationData.cbu}</span>
                </div>
              </div>

              {/* Copy all data */}
              <button
                onClick={copyAllData}
                className="group mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white/70 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white active:scale-[0.99]"
              >
                {dataCopied ? (
                  <>
                    <svg className="h-4 w-4 text-dorado" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span className="font-bold text-dorado">Datos copiados!</span>
                  </>
                ) : dataManual ? (
                  <span className="font-bold text-celeste">Apretá Cmd+C (o Ctrl+C) para copiar</span>
                ) : (
                  <>
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                    </svg>
                    Copiar todos los datos
                  </>
                )}
              </button>

              {/* Trust badge */}
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-celeste/20 bg-celeste/5 p-4">
                <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-celeste" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
                <p className="text-xs leading-relaxed text-white/50">
                  <strong className="text-white/70">Tu donación no paga nafta ni hoteles.</strong>{" "}
                  Paga platos de comida. El viaje se financia con sponsors independientes.
                </p>
              </div>

              {/* QR Code */}
              <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-5">
                  <img
                    src="/images/qr-donar.png"
                    alt="QR para donar a Misión 23"
                    className="h-28 w-28 flex-shrink-0 rounded-lg bg-white p-1.5 cursor-pointer transition-all duration-300 hover:scale-[2.5] hover:shadow-2xl hover:shadow-black/50 hover:z-50 hover:relative"
                  />
                  <div>
                    <p className="text-sm font-bold text-white/70">
                      Escaneá con MercadoPago
                    </p>
                    <p className="mt-1 text-xs text-white/40">
                      Abrí la app de MercadoPago, tocá &ldquo;QR&rdquo; y escaneá este código para donar directo.
                    </p>
                    <p className="mt-2 text-[10px] text-white/25">
                      También funciona con cualquier otro banco o billetera virtual que lea QR.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
