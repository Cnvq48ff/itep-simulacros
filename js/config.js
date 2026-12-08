// Configuración general de los simulacros. Ajusta aquí, no en app.js.
window.CONFIG = {
  // URL del Cloudflare Worker que califica Writing y Speaking (ver README.md).
  // Vacía = el examen funciona, pero Writing y Speaking quedan "sin calificar".
  WORKER_URL: "https://itep-calificador.zack51485154.workers.dev",

  // Si el Worker tiene ACCESS_CODE, la página pide el código antes de empezar.
  PIDE_CODIGO: false,

  // Calificación por bandas de Grammar, Listening y Reading:
  // cada nivel (A1, A2, B1, B2) suma hasta 1 punto en la escala iTEP.
  // El acierto de cada banda se corrige por azar (4 opciones = 25 %) y
  // la banda se considera dominada con DOMINIO de acierto corregido.
  BANDAS: ["A1", "A2", "B1", "B2", "C1"],
  AZAR: 0.25,
  DOMINIO: 0.7,

  // Escala iTEP 0–6 → nivel MCER (como en el informe de iTEP).
  MCER: [
    { min: 0.0, mcer: "Pre-A1" },
    { min: 1.0, mcer: "A1" },
    { min: 2.0, mcer: "A2" },
    { min: 3.0, mcer: "B1" },
    { min: 4.0, mcer: "B2" },
    { min: 5.0, mcer: "C1" },
    { min: 5.5, mcer: "C2" },
  ],

  // Clasificación institucional 1–7 a partir del puntaje global iTEP (0–6).
  // Se aprueba desde el primer nivel con aprueba: true (A2).
  CLASIFICACION: [
    { min: 0.0, nivel: 1, mcer: "A1", aprueba: false },
    { min: 1.5, nivel: 2, mcer: "A1+", aprueba: false },
    { min: 2.0, nivel: 3, mcer: "A2", aprueba: true },
    { min: 2.5, nivel: 4, mcer: "A2+", aprueba: true },
    { min: 3.0, nivel: 5, mcer: "B1", aprueba: true },
    { min: 3.5, nivel: 6, mcer: "B1+", aprueba: true },
    { min: 4.0, nivel: 7, mcer: "B1/B2", aprueba: true },
  ],
};
