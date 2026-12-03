/* Intento de ejemplo: "Cow", Simulacro 1, nivel B2.
 * Usa los datos originales de data/sim1.js (sin mezclar) y la misma fórmula de calificación que la app.
 */
(() => {
  "use strict";
  const C = window.CONFIG;
  const sim = window.SIMULACROS[1];

  // Respuestas de Cow: correctas salvo estas tres (preguntas difíciles, como le pasa a un B2 real).
  const FALLOS = { "g-10": 0, "g-23": 2, "l0-4": 1 };
  const resp = (clave, q) => (clave in FALLOS ? FALLOS[clave] : q.correcta);

  const ENSAYO = `In my opinion, universities should require students to attend classes, although there should be some flexibility for special cases.

The main reason is that going to class helps students stay organized. When attendance is optional, it is very easy to postpone studying until the last week, and then the material becomes overwhelming. For example, last year I took a history course where attendance was not controlled, and many of my classmates only appeared on exam days. Most of them got lower grades than the students who went regularly.

Another reason is that lessons are more than a list of facts. In class we can discuss ideas, ask questions and work in groups, which helps us understand the topic more deeply than just reading the slides at home.

On the other hand, I understand that some students have jobs or need to take care of their families. For this reason, universities should allow a reasonable number of absences, maybe three or four per semester, without any penalty.

To sum up, I think compulsory attendance is the best option, as long as it is applied with common sense.`;

  // Resultado real del calificador gratuito (Llama 3.3 70B), 2026-12-02, dos corridas con el mismo resultado.
  const WRITING = {
    puntaje: 4.8,
    criterios: [
      ["Cumplimiento de la tarea", 5, "Desarrolla su opinión con razones y ejemplos específicos, y alcanza la longitud requerida."],
      ["Organización y cohesión", 5, "Bien organizada, con introducción clara, razones y ejemplos que apoyan la opinión, y una conclusión coherente."],
      ["Gramática", 4.5, "Buen control de las estructuras gramaticales, con pequeñas imperfecciones."],
      ["Vocabulario", 4.5, "Vocabulario adecuado y preciso, aunque no muy variado ni sofisticado."],
    ],
  };

  const HABLA = `Well, one place I really enjoy visiting in my city is the botanical garden, which is about twenty minutes from my house by bus. I usually go there on Sunday mornings, when it's not too crowded. I like walking around the different areas, especially the greenhouse with tropical plants, and sometimes I just sit on a bench and read a book for an hour or so. What makes it special for me is that it's one of the few quiet places in the city. During the week I'm always busy with classes and work, so going there helps me relax and clear my mind. Also, I used to go there with my grandfather when I was a child, so it brings back really good memories. That's why I'd recommend it to anyone who visits my city.`;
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
    h("h1", {}, "Ejemplo de intento: Cow (nivel B2)"),
    h("p", { class: "lead" }, "Así se ve un intento completo del Simulacro 1 que llega al nivel más alto de clasificación. Úsalo como referencia de lo que significa \"B2\" en cada habilidad."),
    h("p", { class: "aviso" }, "Este ejemplo muestra las respuestas del Simulacro 1. Si todavía no lo has hecho, hazlo primero y mira esto después."),
    h("section", { class: "tarjeta" },
      h("div", { class: `veredicto ${cl.aprueba ? "ok" : "mal"}` },
        h("div", {}, h("span", { class: "grande-num" }, `Nivel ${cl.nivel}`), h("span", {}, ` ${cl.mcer}`)),
        h("div", { class: "sello" }, cl.aprueba ? "APROBADO" : "REPROBADO"),
        h("p", {}, `Puntaje global iTEP: ${global.toFixed(1)} / 6 (MCER ${mcer(global)}). El nivel 7 empieza en 4.0.`)),
      h("table", { class: "tabla" },
        h("thead", {}, h("tr", {}, ["Habilidad", "iTEP 0–6", "MCER", "Detalle"].map((t) => h("th", {}, t)))),
        h("tbody", {},
          fila("Grammar", G.puntaje, `${G.ok}/${G.n} correctas (falló 1 de B1 y 1 de B2)`),
          fila("Listening", L.puntaje, `${L.ok}/${L.n} correctas (falló 1 de B2)`),
          fila("Reading", R.puntaje, `${R.ok}/${R.n} correctas`),
          fila("Writing", WRITING.puntaje, "186 palabras · calificado por el calificador real"),
          fila("Speaking", SPEAKING.puntaje, "≈150 palabras en 60 s · puntaje de referencia")))),

    h("section", { class: "tarjeta" },
      h("h2", {}, "Qué hace a Cow un B2"),
      h("ul", {},
        h("li", {}, h("strong", {}, "Grammar: "), "domina todo lo de A1–A2 y casi todo B1 (tiempos perfectos, pasiva, condicionales). Falla solo en estructuras raras de B2, como la inversión después de «Hardly»."),
        h("li", {}, h("strong", {}, "Listening: "), "entiende ideas principales, datos (fechas, cifras) y razones. Falla una pregunta de inferencia, la de «por qué el final sorprende», que exige captar la ironía."),
        h("li", {}, h("strong", {}, "Reading: "), "responde también las preguntas de vocabulario en contexto («spread», «justify») y de idea principal, que son las que separan B1 de B2."),
        h("li", {}, h("strong", {}, "Writing: "), "toma una posición clara, la apoya con un ejemplo personal concreto, reconoce el otro lado («On the other hand…») y cierra con una conclusión que matiza («as long as…»). Usa oraciones complejas (although, when, which) casi sin errores."),
        h("li", {}, h("strong", {}, "Speaking: "), "habla los 60 segundos sin pausas largas (unas 150 palabras), responde las tres partes de la pregunta (dónde, qué hace, por qué) y usa estructuras como «used to», «What makes it special is…», «That's why I'd recommend…»."))),

    h("section", { class: "tarjeta" }, h("h2", {}, "Writing de Cow: 4.8 / 6"),
      h("p", { class: "nota" }, sim.writing.consigna),
      h("p", { class: "texto-usuario" }, ENSAYO),
      h("table", { class: "tabla" }, h("tbody", {}, WRITING.criterios.map(([n, p, c]) => h("tr", {}, h("th", {}, n), h("td", { class: "num-g" }, p.toFixed(1)), h("td", {}, c))))),
      h("p", {}, h("strong", {}, "Para subir aún más: "), "usar vocabulario más preciso o académico (p. ej. «mandatory», «self-discipline», «engagement») y variar los conectores en lugar de repetir «reason»."),
      h("p", { class: "nota" }, "Notas y comentarios por criterio del calificador gratuito (Llama 3.3 70B), con la misma rúbrica que usa la app.")),

    h("section", { class: "tarjeta" }, h("h2", {}, "Speaking de Cow: 4.0 / 6 (referencia)"),
      h("p", { class: "nota" }, sim.speaking.consigna),
      h("p", { class: "texto-usuario" }, HABLA),
      h("p", {}, "Por qué es B2: responde todo lo que se pregunta, organiza la respuesta (lugar → qué hace → por qué → recomendación), mantiene un ritmo natural de unas 150 palabras por minuto y usa estructuras variadas sin errores que confundan."),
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
