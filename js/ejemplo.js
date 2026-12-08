/* Intentos de ejemplo: "Cow", nivel B2, para cada simulacro (ejemplo-b2.html?sim=N).
 * Usa los datos originales de data/sim1.js (sin mezclar) y la misma fórmula de calificación que la app.
 */
(() => {
  "use strict";
  const C = window.CONFIG;
  const ID = Math.min(15, Math.max(1, parseInt(new URLSearchParams(location.search).get("sim"), 10) || 1));
  const sim = window.SIMULACROS[ID];
  const cow = window.COW[ID];
  const notas = window.COW_NOTAS[ID];

  // Perfil de Cow (B2): falla las palabras C1 de Grammar, el último ítem B2 de "encontrar el error"
  // y, si el Listening tiene 3 o más preguntas B2, la última de ellas. Todo lo demás, correcto.
  const FALLOS = {};
  sim.grammar.items.forEach((q, i) => { if (q.nivel === "C1") FALLOS[`g-${i}`] = (q.correcta + 1) % 4; });
  const ultB2 = sim.grammar.items.map((q, i) => (q.partes && q.nivel === "B2" ? i : -1)).filter((i) => i >= 0).at(-1);
  FALLOS[`g-${ultB2}`] = (sim.grammar.items[ultB2].correcta + 1) % 4;
  const lB2 = sim.listening.flatMap((l, j) => l.preguntas.map((q, i) => (q.nivel === "B2" ? [j, i, q] : null))).filter(Boolean);
  if (lB2.length >= 3) { const [j, i, q] = lB2.at(-1); FALLOS[`l${j}-${i}`] = (q.correcta + 1) % 4; }
  const resp = (clave, q) => (clave in FALLOS ? FALLOS[clave] : q.correcta);

  const ENSAYO = cow.ensayo;
  const WRITING = notas;
  const HABLA = cow.habla;
  const SPEAKING = { puntaje: 4.0 }; // referencia según la rúbrica (ver nota en la página)

  // ---- misma fórmula por bandas que js/app.js ----
  function puntajeMC(items, clave) {
    const banda = {};
    let ok = 0;
    items.forEach((q, i) => {
      const b = (banda[q.nivel] ||= { n: 0, ok: 0 });
      b.n++;
      if (resp(clave(i), q) === q.correcta) { b.ok++; ok++; }
    });
    const val = C.BANDAS.map((b) => {
      const x = banda[b];
      if (!x) return null;
      const c = Math.max(0, (x.ok / x.n - C.AZAR) / (1 - C.AZAR));
      return Math.min(1, c / C.DOMINIO);
    });
    for (let i = val.length - 1; i >= 0; i--) if (val[i] == null) val[i] = Math.max(0, ...val.slice(i + 1).filter((v) => v != null));
    return { ok, n: items.length, puntaje: Math.round(val.reduce((a, v) => a + v, 0) * 10) / 10 };
  }
  const mcer = (p) => C.MCER.filter((x) => p >= x.min).at(-1).mcer;
  const clasif = (p) => C.CLASIFICACION.filter((x) => p >= x.min).at(-1);

  const n0 = sim.listening[0].preguntas.length, m0 = sim.reading[0].preguntas.length;
  const G = puntajeMC(sim.grammar.items, (i) => `g-${i}`);
  const L = puntajeMC([...sim.listening[0].preguntas, ...sim.listening[1].preguntas], (i) => (i < n0 ? `l0-${i}` : `l1-${i - n0}`));
  const R = puntajeMC([...sim.reading[0].preguntas, ...sim.reading[1].preguntas], (i) => (i < m0 ? `r0-${i}` : `r1-${i - m0}`));
  const global = Math.round(((G.puntaje + L.puntaje + R.puntaje + WRITING.puntaje + SPEAKING.puntaje) / 5) * 10) / 10;
  const cl = clasif(global);

  // ---- render ----
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) if (v != null) k === "class" ? (el.className = v) : el.setAttribute(k, v);
    for (const k of kids.flat(Infinity)) if (k != null && k !== false) el.append(k instanceof Node ? k : String(k));
    return el;
  }
  const texto = (q) => (q.partes ? q.partes.join(" ") + (q.final || "") : q.enunciado);
  const ops = (q) => q.partes || q.opciones;
  function lista(items, clave) {
    return h("ol", { class: "revision" }, items.map((q, i) => {
      const r = resp(clave(i), q), bien = r === q.correcta;
      return h("li", { class: bien ? "bien" : "malo" },
        h("p", {}, texto(q)),
        h("p", { class: "nota" }, `${q.partes ? "Cow marcó como error" : "Cow"}: «${ops(q)[r]}» ${bien ? "✔" : `✘ · Correcta: «${ops(q)[q.correcta]}»`} · Nivel ${q.nivel}`),
        !bien && q.explicacion ? h("p", { class: "nota" }, q.explicacion) : null);
    }));
  }
  const fila = (n, x, det) => h("tr", {}, h("th", {}, n), h("td", { class: "num-g" }, x.toFixed(1)), h("td", {}, mcer(x)), h("td", { class: "nota" }, det));

  document.getElementById("app").replaceChildren(h("main", { class: "centro resultados" },
    h("p", {}, h("a", { href: "./" }, "← Volver a los simulacros")),
    h("nav", { class: "sims-ejemplo" }, Object.keys(window.COW).map((n) => h("a", { href: `?sim=${n}`, class: +n === ID ? "act" : null }, `Simulacro ${n}`))),
    h("h1", {}, `Ejemplo de intento: Cow (nivel B2) · Simulacro ${ID}`),
    h("p", { class: "lead" }, `Así se ve un intento completo del Simulacro ${ID} que llega al nivel más alto de clasificación. Úsalo como referencia de lo que significa "B2" en cada habilidad.`),
    h("p", { class: "aviso" }, `Este ejemplo muestra las respuestas del Simulacro ${ID}. Si todavía no lo has hecho, hazlo primero y mira esto después.`),
    h("section", { class: "tarjeta" },
      h("div", { class: `veredicto ${cl.aprueba ? "ok" : "mal"}` },
        h("div", {}, h("span", { class: "grande-num" }, `Nivel ${cl.nivel}`), h("span", {}, ` ${cl.mcer}`)),
        h("div", { class: "sello" }, cl.aprueba ? "APROBADO" : "REPROBADO"),
        h("p", {}, `Puntaje global iTEP: ${global.toFixed(1)} / 6 (MCER ${mcer(global)}). El nivel 7 empieza en 4.0.`)),
      h("table", { class: "tabla" },
        h("thead", {}, h("tr", {}, ["Habilidad", "iTEP 0–6", "MCER", "Detalle"].map((t) => h("th", {}, t)))),
        h("tbody", {},
          fila("Grammar", G.puntaje, `${G.ok}/${G.n} correctas (falló las 2 palabras C1 y 1 ítem B2)`),
          fila("Listening", L.puntaje, `${L.ok}/${L.n} correctas${L.ok < L.n ? " (falló 1 de B2)" : ""}`),
          fila("Reading", R.puntaje, `${R.ok}/${R.n} correctas`),
          fila("Writing", WRITING.puntaje, `${WRITING.palabras} palabras · calificado por el calificador real`),
          fila("Speaking", SPEAKING.puntaje, "≈150 palabras en 60 s · puntaje de referencia")))),

    h("section", { class: "tarjeta" },
      h("h2", {}, "Qué hace a Cow un B2"),
      h("ul", {},
        h("li", {}, h("strong", {}, "Grammar: "), "reconoce todo el vocabulario básico e intermedio y casi todo el de B2 (palabras como «proceed», «reluctant», «implement»), y detecta los errores de tiempos, condicionales y pasiva. Falla las 2 palabras C1, que la mayoría no conoce, y una estructura rara de B2. Conocer esas palabras C1 es lo que subiría Grammar por encima de 4.0."),
        h("li", {}, h("strong", {}, "Listening: "), "entiende ideas principales, datos (fechas, cifras) y razones, y pasa a las preguntas sin necesitar siempre la segunda reproducción. Si falla, es en una pregunta de inferencia de nivel B2, de las que exigen entender lo que no se dice directamente."),
        h("li", {}, h("strong", {}, "Reading: "), "responde también las preguntas de vocabulario en contexto y de idea principal o intención del autor, que son las que separan B1 de B2."),
        h("li", {}, h("strong", {}, "Writing: "), "toma una posición clara, la apoya con un ejemplo personal concreto, reconoce el otro lado («On the other hand…», «However…») y cierra con una conclusión que matiza («as long as…», «provided that…»). Usa oraciones complejas casi sin errores y respeta el límite de 150–200 palabras."),
        h("li", {}, h("strong", {}, "Speaking: "), "habla los 60 segundos sin pausas largas (unas 130 palabras), responde todas las partes de la pregunta en orden y usa estructuras variadas («used to», «What I like most is…», «I'd…», «If I could…»)."))),

    h("section", { class: "tarjeta" }, h("h2", {}, `Writing de Cow: ${WRITING.puntaje.toFixed(1)} / 6`),
      h("p", { class: "nota" }, sim.writing.consigna),
      h("p", { class: "texto-usuario" }, ENSAYO),
      h("table", { class: "tabla" }, h("tbody", {}, WRITING.criterios.map(([n, p, c]) => h("tr", {}, h("th", {}, n), h("td", { class: "num-g" }, p.toFixed(1)), h("td", {}, c))))),
      h("p", { class: "nota" }, "Notas y comentarios por criterio del calificador gratuito (Llama 3.3 70B), con la misma rúbrica que usa la app. El ensayo es de nivel B2 alto: un B2 con algunos errores más sacaría alrededor de 4.0.")),

    h("section", { class: "tarjeta" }, h("h2", {}, "Speaking de Cow: 4.0 / 6 (referencia)"),
      h("p", { class: "nota" }, sim.speaking.consigna),
      h("p", { class: "texto-usuario" }, HABLA),
      h("p", {}, "Por qué es B2: responde todo lo que se pregunta, organiza la respuesta en un orden lógico, mantiene un ritmo natural de unas 130 palabras por minuto y usa estructuras variadas sin errores que confundan."),
      h("p", { class: "nota" }, "Esta respuesta es un ejemplo escrito, así que no pasó por el calificador (que necesita una grabación de voz). El 4.0 es el puntaje que le corresponde según la rúbrica de la app para una respuesta así dicha con pronunciación clara.")),

    h("section", { class: "tarjeta" }, h("h2", {}, "Todas las respuestas de Cow"),
      h("details", {}, h("summary", {}, `Grammar (${G.ok}/${G.n})`), lista(sim.grammar.items, (i) => `g-${i}`)),
      sim.listening.map((l, j) => h("details", {}, h("summary", {}, `Listening · Parte ${j + 1}: ${l.titulo}`), lista(l.preguntas, (i) => `l${j}-${i}`))),
      sim.reading.map((r, j) => h("details", {}, h("summary", {}, `Reading · Parte ${j + 1}: ${r.titulo}`), lista(r.preguntas, (i) => `r${j}-${i}`))))));

  // Al imprimir (o con ?pdf) se despliegan todas las respuestas.
  const abrirTodo = () => document.querySelectorAll("details").forEach((d) => (d.open = true));
  window.addEventListener("beforeprint", abrirTodo);
  if (new URLSearchParams(location.search).has("pdf")) abrirTodo();
})();
