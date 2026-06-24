export const provinceNames = [
  "Tierra del Fuego", "Santa Cruz", "Chubut", "Río Negro", "Neuquén",
  "La Pampa", "San Luis", "Mendoza", "San Juan", "La Rioja",
  "Catamarca", "Santiago del Estero", "Tucumán", "Salta", "Jujuy",
  "Formosa", "Chaco", "Corrientes", "Misiones", "Entre Ríos",
  "Córdoba", "Buenos Aires", "Santa Fe",
];

export const TOTAL_KM = 10_000;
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
        q: "Es posible hacer 23 provincias en 23 días?",
        a: "Ese es el punto. Es un desafío real con consecuencias reales. Si no se completa una provincia antes de las 23:59... bueno, vas a tener que seguirlo para ver qué pasa."
      },
      {
        q: "Qué pasa si no se llega a los 100.000 platos?",
        a: "Si llegamos a 73.000, son 73.000 personas que comen. Cada plato importa. Pero la meta son 100.000 y no vamos a parar hasta llegar."
      },
      {
        q: "Qué tiene que hacer Juan en cada provincia?",
        a: "Tres cosas innegociables: conseguir una firma en la bandera, completar una actividad cultural local, y terminar todo antes de las 23:59. Qué actividad? Eso lo vas a ver en tiempo real."
      },
      {
        q: "Qué pasa si falla una regla?",
        a: "Seguí la misión y vas a ver. Las reglas son reales. No hay trampa."
      },
    ]
  },
  {
    category: "Participación y La Bandera",
    items: [
      {
        q: "Cómo eligen a quién firma la bandera?",
        a: "Una persona por provincia. Si querés ser la firma de la tuya, mandá un mensaje por Instagram a @juankurtzemann con tu provincia y por qué vos."
      },
      {
        q: "Qué va a pasar con la bandera después?",
        a: "Se entrega a la Selección Argentina para el Mundial 2026. 23 firmas que representan a 46 millones de argentinos."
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
        q: "Cuándo arranca?",
        a: "16 de mayo de 2026. El reloj ya está corriendo."
      },
      {
        q: "Juan viaja solo?",
        a: "Juan es la cara, pero hay equipo. Y en algunas provincias se suman copilotos. Quiénes? Eso se va a ir revelando."
      },
      {
        q: "Cómo sigo el avance?",
        a: "Contenido diario en Instagram (@juankurtzemann), YouTube (@juankurt) y TikTok (@juan.kurtzemann). Todo en tiempo real."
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
