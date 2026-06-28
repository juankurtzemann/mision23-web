export const provinceNames = [
  "Tierra del Fuego", "Santa Cruz", "Chubut", "Río Negro", "Neuquén",
  "La Pampa", "San Luis", "Mendoza", "San Juan", "La Rioja",
  "Catamarca", "Santiago del Estero", "Tucumán", "Salta", "Jujuy",
  "Formosa", "Chaco", "Corrientes", "Misiones", "Entre Ríos",
  "Córdoba", "Buenos Aires", "Santa Fe",
];

/**
 * Vlog de YouTube de cada provincia, en el orden real de la ruta (día 1 → 23).
 * Las claves coinciden con provinceNames. Tocando la provincia en el mapa se abre su video.
 */
export const provinceVideos: Record<string, string> = {
  "Tierra del Fuego": "https://youtu.be/cWM4ibttAno",       // Día 1
  "Santa Cruz": "https://youtu.be/y8nhrDFweOA",             // Día 2
  "Chubut": "https://youtu.be/MsWQYDl7Iig",                 // Día 3
  "Río Negro": "https://youtu.be/8wGf6pltSlc",              // Día 4
  "Neuquén": "https://youtu.be/CkxkvZ4WDTU",                // Día 5
  "La Pampa": "https://youtu.be/iJ6WiS_q2YM",               // Día 6
  "San Luis": "https://youtu.be/RVgWbU7OxQM",               // Día 7
  "Mendoza": "https://youtu.be/yNCG0weNoDI",                // Día 8
  "San Juan": "https://youtu.be/dKNPTaT0SGA",               // Día 9 (Barassi)
  "La Rioja": "https://youtu.be/PHF2GN09YXQ",               // Día 10
  "Catamarca": "https://youtu.be/lVEzmfuasBM",              // Día 11
  "Santiago del Estero": "https://youtu.be/5Ocfoq2_muY",    // Día 12 (Autódromo Termal)
  "Tucumán": "https://youtu.be/Z5vOlnEI38M",                // Día 13 (Nico Sánchez)
  "Salta": "https://youtu.be/nGymgUGV7ec",                  // Día 14
  "Jujuy": "https://youtu.be/hpdn8GMUgtQ",                  // Día 15
  "Formosa": "https://youtu.be/Di2v-z8-59o",                // Día 16
  "Chaco": "https://youtu.be/NnBti6jCj-8",                  // Día 17
  "Corrientes": "https://youtu.be/2dY9WhziWdk",             // Día 18
  "Misiones": "https://youtu.be/24IpixbLLzA",               // Día 19
  "Entre Ríos": "https://youtu.be/7xOrguztTiI",             // Día 20 (Comedor)
  "Córdoba": "https://youtu.be/9cXg6-Br0F0",                // Día 21
  "Buenos Aires": "https://youtu.be/ulH6Yf5sY9k",           // Día 22 (Gero Arias)
  "Santa Fe": "https://youtu.be/UE7MaU8xVBw",               // Día 23 (Gran final)
};

export const TOTAL_KM = 15_000;
export const TOTAL_MEALS_GOAL = 100_000;
/** Platos recaudados hasta el momento. Cambiar acá actualiza todos los contadores y barras de progreso del sitio. */
export const CURRENT_PLATES = 16000;
export const MISSION_START = "2026-05-16T00:00:00-03:00";
export const MISSION_END = "2026-06-07T23:59:00-03:00";
export const TOTAL_DAYS = 23;

/**
 * Returns the current mission day (1-23) based on the local date.
 * Returns 0 if mission hasn't started, TOTAL_DAYS+1 if it's over.
 * provinceNames[currentDay - 1] is the province for that day.
 */
export function getCurrentMissionDay(now: Date = new Date()): number {
  const start = new Date(MISSION_START);
  const msPerDay = 1000 * 60 * 60 * 24;
  // Use local-date comparison to avoid timezone edge cases at the day boundary
  const startMidnight = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const nowMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dayIndex = Math.floor((nowMidnight.getTime() - startMidnight.getTime()) / msPerDay);
  if (dayIndex < 0) return 0;
  if (dayIndex >= TOTAL_DAYS) return TOTAL_DAYS + 1;
  return dayIndex + 1;
}

export const donationData = {
  entity: "ASOCIACION CIVIL BAR",
  bank: "Banco Macro",
  cuit: "30-71209490-3",
  cbu: "2850332330094193889051",
  alias: "MISION23.COM",
};

export const faqData = [
  {
    category: "Transparencia y Fondos",
    items: [
      {
        q: "La plata le llega directamente a Juan?",
        a: "No. Juan no recibe, gestiona ni toca un solo peso. El 100% de las donaciones van directo a la cuenta de ASOCIACION CIVIL BAR, CUIT 30-71209490-3, Banco Macro. Juan no tiene acceso a esa cuenta. Todo auditado por Bancos de Alimentos de Argentina."
      },
      {
        q: "Quién audita las donaciones?",
        a: "Bancos de Alimentos de Argentina (BAA). Ellos auditan y distribuyen federalmente cada peso recaudado."
      },
      {
        q: "Juan gana algo con esto?",
        a: "Cero. Nada. La misión es 100% solidaria y sin fines de lucro. La única motivación es que haya menos gente con hambre en Argentina."
      },
      {
        q: "Cómo se financia el viaje entonces?",
        a: "Combustible, comida de Juan, mantenimiento del vehículo: todo eso sale de fondos propios y sponsors de la misión. Ni un solo peso del alias va a gastos personales. Cero."
      },
    ]
  },
  {
    category: "La Misión y las Reglas",
    items: [
      {
        q: "Era posible hacer 23 provincias en 23 días?",
        a: "Todos decían que no. Y se hizo: 23 provincias completas en 23 días consecutivos, cada una antes de las 23:59. Sin saltarse ninguna."
      },
      {
        q: "Se llegó a los 100.000 platos?",
        a: "La ruta terminó, pero la recaudación sigue abierta. Cada plato cuenta y la cuenta no para: podés sumar el tuyo ahora mismo por el alias MISION23.COM."
      },
      {
        q: "Qué tenía que hacer Juan en cada provincia?",
        a: "Tres cosas innegociables: conseguir una firma en la bandera, completar una actividad cultural local, y terminar todo antes de las 23:59. Las cumplió las 23 veces."
      },
      {
        q: "Falló alguna regla?",
        a: "Ninguna. 23 de 23. Las reglas eran reales y se cumplieron todas, en cámara."
      },
    ]
  },
  {
    category: "Participación y La Bandera",
    items: [
      {
        q: "Quiénes firmaron la bandera?",
        a: "Una persona por provincia: 23 firmas que representan a 46 millones de argentinos. Referentes, atletas y gente con historias que merecen contarse."
      },
      {
        q: "Qué pasó con la bandera?",
        a: "Llegó a su destino: se la entregamos a la Selección Argentina, de la mano del Presidente de la AFA, de cara al Mundial 2026."
      },
      {
        q: "Puedo donar con tarjeta?",
        a: "Estamos trabajando en habilitarlo. Por ahora, transferencia bancaria al alias MISION23.COM."
      },
    ]
  },
  {
    category: "Sobre el Viaje",
    items: [
      {
        q: "Cuándo fue?",
        a: "Del 16 de mayo al 7 de junio de 2026. 23 días, de Ushuaia a Rosario. Misión cumplida."
      },
      {
        q: "Juan viajó solo?",
        a: "Juan fue la cara, pero hubo un equipo enorme atrás. Y en varias provincias se sumaron copilotos."
      },
      {
        q: "Dónde veo todo lo que pasó?",
        a: "Está todo en Instagram (@juankurtzemann), YouTube (@juankurt) y TikTok (@juankurtzemann). 23 días documentados día por día."
      },
    ]
  },
  {
    category: "Sponsors y Alianzas",
    items: [
      {
        q: "Mi empresa puede sponsorear la Misión?",
        a: "Sí. Los sponsors hacen posible la logística para que el 100% de las donaciones vaya a comida. Escribí a kurtzemannjuan@gmail.com"
      },
      {
        q: "Cómo se calcula el valor de $1.000 por plato?",
        a: "Es el costo promedio estimado para rescatar y distribuir un plato nutritivo a través de Bancos de Alimentos de Argentina. Varía por región."
      },
    ]
  },
];
