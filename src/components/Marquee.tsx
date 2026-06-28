"use client";

const items = [
  "MISIÓN CUMPLIDA",
  "23 PROVINCIAS",
  "23 DÍAS",
  "+15.000 KM",
  "BANDERA ENTREGADA",
  "LO DIJERON IMPOSIBLE",
  "CADA PLATO CUENTA",
  "GRACIAS ARGENTINA",
];

export function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden bg-dorado py-3.5">
      <div className="marquee-container">
        <div className="flex animate-marquee whitespace-nowrap">
          {doubled.map((item, i) => (
            <span key={i} className="mx-6 flex items-center gap-3 font-heading text-sm font-800 tracking-wider text-asfalto sm:text-base">
              <span className="h-1.5 w-1.5 rounded-full bg-asfalto/30" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
