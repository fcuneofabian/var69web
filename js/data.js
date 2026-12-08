/* =========================================================
   EL VAR 69 RESTOBAR — Datos editables
   Agrega eventos, promociones y testimonios reales cuando estén
   confirmados. Todo lo que esté vacío se muestra como pendiente.
   ========================================================= */

window.VAR69_DATA = {
  /* -------------------------------------------------------
     CARTELERA
     Campos:
       filter: "orquesta" | "salsa" | "karaoke" | "especial"
       category: etiqueta visible
       title: nombre del evento
       description: texto breve
       date: "2026-12-31" (déjalo en null si no está confirmada)
       dateLabel: texto cuando no hay fecha confirmada
       dayLabel: etiqueta corta sobre la fecha
       accent: color de acento del flyer
       reference: true para marcar contenido demostrativo
     ------------------------------------------------------- */
  events: [
    {
      id: "la-69-orquesta",
      filter: "orquesta",
      category: "La 69 Orquesta",
      title: "La 69 en vivo",
      description:
        "La orquesta de la casa sube al escenario con salsa y cumbia para toda la noche.",
      date: null,
      dateLabel: "Fecha por confirmar",
      dayLabel: "Próx.",
      accent: "#00DFF0",
      reference: true,
    },
    {
      id: "noche-salsa-cumbia",
      filter: "salsa",
      category: "Salsa & cumbia",
      title: "La noche se baila",
      description:
        "Una sesión de salsa y cumbia para los que no se quedan sentados cuando empieza el ritmo.",
      date: null,
      dateLabel: "Fecha por confirmar",
      dayLabel: "Próx.",
      accent: "#D89B45",
      reference: true,
    },
    {
      id: "karaoke",
      filter: "karaoke",
      category: "Karaoke",
      title: "Micrófono abierto",
      description:
        "El despecho se canta en vivo. Pide tu tema, junta valor y que el coro lo ponga la mesa de al lado.",
      date: null,
      dateLabel: "Fecha por confirmar",
      dayLabel: "Próx.",
      accent: "#A83E35",
      reference: true,
    },
    {
      id: "noche-especial",
      filter: "especial",
      category: "Eventos especiales",
      title: "Noche de celebración",
      description:
        "Cumpleaños, reencuentros y brindis: la casa se prepara para las fechas que se recuerdan.",
      date: null,
      dateLabel: "Fecha por confirmar",
      dayLabel: "Próx.",
      accent: "#00B8E8",
      reference: true,
    },
  ],

  /* -------------------------------------------------------
     PROMOCIONES
     Solo publica promociones vigentes, con precio y condiciones
     confirmadas. Mientras esté vacío se muestra un estado elegante.
     Ejemplo:
     {
       title: "Noche de promoción",
       description: "Descripción real de la promoción.",
       price: "S/ 00.00",
       validity: "Válido hasta el 31/12/2026",
       conditions: "Condiciones reales.",
       image: "assets/img/mi-foto.jpg"
     }
     ------------------------------------------------------- */
  promotions: [],

  /* -------------------------------------------------------
     TESTIMONIOS
     No inventes testimonios, nombres, puntuaciones ni fuentes.
     Ejemplo:
     {
       quote: "Texto autorizado por el cliente.",
       author: "Nombre o iniciales autorizadas",
       source: "Google / Instagram / Facebook",
       rating: 5
     }
     ------------------------------------------------------- */
  testimonials: [],
};
