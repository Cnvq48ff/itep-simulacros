/* Motor de los simulacros tipo iTEP.
 * Flujo fijo: Grammar → Listening 1 → Listening 2 → Reading 1 → Reading 2 → Writing → Speaking → Resultados.
 * No hay vuelta atrás entre secciones; el tiempo sigue corriendo aunque se recargue la página.
 */
(() => {
  "use strict";
  const C = window.CONFIG;
  const SIMS = window.SIMULACROS || {};
  const KEY = "itep-sim-estado-v1";
  const HIST = "itep-sim-historial-v1";
  const app = document.getElementById("app");
  let S = cargar();
  let tick = null;
  let audioActual = null;
  let grabador = null;
  let medidor = null;

  // ---------- utilidades ----------
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "text") el.textContent = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids.flat(Infinity)) {
      if (k == null || k === false) continue;
      el.append(k instanceof Node ? k : document.createTextNode(String(k)));
    }
    return el;
  }
  const letras = ["A", "B", "C", "D"];
  const ahora = () => Date.now();
  function cargar() {
    try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; }
  }
  function guardar() { if (S) localStorage.setItem(KEY, JSON.stringify(S)); }
  function mmss(ms) {
    const t = Math.max(0, Math.ceil(ms / 1000));
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  }
  function contarPalabras(t) { return (t.trim().match(/[A-Za-zÀ-ÿ0-9'’-]+/g) || []).length; }
  function mcer(p) { let r = C.MCER[0].mcer; for (const x of C.MCER) if (p >= x.min) r = x.mcer; return r; }
  function clasif(p) { let r = C.CLASIFICACION[0]; for (const x of C.CLASIFICACION) if (p >= x.min) r = x; return r; }
  const r1 = (x) => Math.round(x * 10) / 10;
  function limpiar() {
    clearInterval(tick); tick = null;
    if (audioActual) { audioActual.onpause = null; audioActual.pause(); audioActual = null; }
    if (medidor) { cancelAnimationFrame(medidor); medidor = null; }
    app.replaceChildren();
    window.scrollTo(0, 0);
  }

  // ---------- IndexedDB para la grabación del Speaking ----------
  function idb() {
    return new Promise((res, rej) => {
      const q = indexedDB.open("itep-sim", 1);
      q.onupgradeneeded = () => q.result.createObjectStore("blobs");
      q.onsuccess = () => res(q.result);
      q.onerror = () => rej(q.error);
    });
  }
  async function idbPut(k, v) {
    const db = await idb();
    return new Promise((res, rej) => {
      const tx = db.transaction("blobs", "readwrite");
      tx.objectStore("blobs").put(v, k);
      tx.oncomplete = res; tx.onerror = () => rej(tx.error);
    });
  }
  async function idbGet(k) {
    const db = await idb();
    return new Promise((res, rej) => {
      const q = db.transaction("blobs").objectStore("blobs").get(k);
      q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
    });
  }

  // ---------- pasos del examen ----------
  function pasos(sim) {
    return [
      { k: "grammar", nombre: "Grammar" },
      { k: "listening", i: 0, nombre: "Listening · Parte 1" },
      { k: "listening", i: 1, nombre: "Listening · Parte 2" },
      { k: "reading", i: 0, nombre: "Reading · Parte 1" },
      { k: "reading", i: 1, nombre: "Reading · Parte 2" },
      { k: "writing", nombre: "Writing" },
      { k: "speaking", nombre: "Speaking" },
    ].map((p) => ({ ...p, tiempo: tiempoDe(sim, p) }));
  }
  function tiempoDe(sim, p) {
    if (p.k === "grammar") return sim.grammar.tiempo;
    if (p.k === "listening") return sim.listening[p.i].tiempo;
    if (p.k === "reading") return sim.reading[p.i].tiempo;
    if (p.k === "writing") return sim.writing.tiempo;
    return sim.speaking.preparacion + sim.speaking.respuesta;
  }
  const simActual = () => SIMS[S.simId];
  const pasoActual = () => pasos(simActual())[S.paso];

  // ---------- encabezado ----------
  function cabecera(titulo, conReloj) {
    const lista = pasos(simActual());
    const chips = h("ol", { class: "chips", "aria-label": "Secciones" },
      lista.map((p, i) => h("li", { class: i < S.paso ? "hecho" : i === S.paso ? "actual" : "" }, p.nombre)));
    const reloj = conReloj ? h("div", { class: "reloj", id: "reloj", role: "timer", "aria-live": "off" }, "--:--") : null;
    return h("header", { class: "barra" },
      h("div", { class: "barra-fila" },
        h("div", { class: "marca" }, `Simulacro ${S.simId}`, h("span", { class: "sub" }, titulo)),
        reloj),
      chips);
  }
  function arrancarReloj(alTerminar) {
    const el = document.getElementById("reloj");
    const paso = () => {
      const resta = S.fin - ahora();
      if (el) {
        el.textContent = mmss(resta);
        el.classList.toggle("urgente", resta < 60000);
      }
      if (resta <= 0) { clearInterval(tick); tick = null; alTerminar(); }
    };
    paso();
    tick = setInterval(paso, 250);
  }

  // ---------- pantalla de inicio ----------
  function inicio() {
    limpiar();
    if (S && !S.terminado) return enCurso();
    if (S && S.terminado) return resultados();
    const hist = JSON.parse(localStorage.getItem(HIST) || "[]");
    const ids = Object.keys(SIMS).map(Number).sort((a, b) => a - b);
    let elegido = null;
    const nombre = h("input", { id: "nombre", type: "text", autocomplete: "name", required: true, maxlength: 80, placeholder: "Nombre y apellido" });
    const codigo = C.PIDE_CODIGO ? h("input", { id: "codigo", type: "text", autocomplete: "off", placeholder: "Código que te dio tu docente" }) : null;
    const acepto = h("input", { id: "acepto", type: "checkbox" });
    const estadoMic = h("p", { class: "nota", id: "estado-mic" }, "Aún no has probado el micrófono.");
    let micOk = false;
    const botonesSim = h("div", { class: "sims" }, ids.map((id) => {
      const hecho = hist.filter((x) => x.simId === id).length;
      return h("button", {
        type: "button", class: "sim", "aria-pressed": "false",
        onclick: (e) => {
          elegido = id;
          botonesSim.querySelectorAll(".sim").forEach((b) => b.setAttribute("aria-pressed", "false"));
          e.currentTarget.setAttribute("aria-pressed", "true");
        },
      }, h("strong", {}, `Simulacro ${id}`), h("span", {}, hecho ? `Hecho ${hecho} vez/veces` : "Sin hacer"));
    }));
    const error = h("p", { class: "error", role: "alert" });
    const probarMic = async () => {
      estadoMic.textContent = "Habla durante 3 segundos…";
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const ctx = new AudioContext();
        const an = ctx.createAnalyser();
        ctx.createMediaStreamSource(stream).connect(an);
        const buf = new Float32Array(an.fftSize);
        let max = 0;
        const t0 = ahora();
        await new Promise((res) => {
          const f = () => {
            an.getFloatTimeDomainData(buf);
            for (const v of buf) max = Math.max(max, Math.abs(v));
            if (ahora() - t0 < 3000) requestAnimationFrame(f); else res();
          };
          f();
        });
        stream.getTracks().forEach((t) => t.stop());
        ctx.close();
        micOk = max > 0.02;
        estadoMic.textContent = micOk ? "Micrófono funcionando ✔" : "No se detectó voz. Revisa el micrófono y vuelve a probar.";
      } catch {
        estadoMic.textContent = "El navegador no dio permiso al micrófono. Sin micrófono el Speaking queda en 0.";
      }
    };
    const empezar = (e) => {
      e.preventDefault();
      error.textContent = "";
      if (!nombre.value.trim()) return (error.textContent = "Escribe tu nombre.");
      if (!elegido) return (error.textContent = "Elige un simulacro.");
      if (C.PIDE_CODIGO && !codigo.value.trim()) return (error.textContent = "Escribe el código de acceso.");
      if (!acepto.checked) return (error.textContent = "Confirma que leíste las reglas.");
      if (!micOk && !confirm("No has probado el micrófono. ¿Empezar de todas formas?")) return;
      S = {
        v: 1, simId: elegido, nombre: nombre.value.trim(), codigo: codigo ? codigo.value.trim() : "",
        paso: 0, fase: "intro", fin: 0, resp: {}, plays: {}, writing: "", speaking: "pendiente",
        cambiosPestana: 0, inicio: new Date().toISOString(), terminado: false, calif: {},
      };
      guardar();
      document.documentElement.requestFullscreen?.().catch(() => {});
      intro();
    };
    app.append(
      h("main", { class: "inicio" },
        h("h1", {}, "Simulacros de examen tipo iTEP"),
        h("p", { class: "lead" }, "Examen de clasificación de inglés: Grammar, Listening, Reading, Writing y Speaking. Al final obtienes tu puntaje en la escala iTEP (0–6), tu nivel MCER y tu nivel de clasificación (1–7). Se aprueba desde el nivel 3 (A2)."),
        h("form", { class: "tarjeta", onsubmit: empezar },
          h("label", { for: "nombre" }, "Tu nombre"), nombre,
          codigo && h("label", { for: "codigo" }, "Código de acceso"), codigo,
          h("p", { class: "etiqueta" }, "Elige un simulacro"), botonesSim,
          h("div", { class: "reglas" },
            h("h2", {}, "Reglas (como en el examen real)"),
            h("ul", {},
              h("li", {}, "Las secciones van en orden fijo y no se puede volver a una sección terminada."),
              h("li", {}, "Cada sección tiene su propio tiempo. Al llegar a 0 pasa sola a la siguiente; lo no contestado cuenta como incorrecto."),
              h("li", {}, "Listening: primero el audio y después las preguntas. La Parte 1 se escucha máximo 2 veces y la Parte 2 una sola vez. No se puede pausar ni adelantar."),
              h("li", {}, "Para terminar una sección antes de tiempo debes responder todas sus preguntas."),
              h("li", {}, "Reading: cada lectura solo se ve durante su tiempo."),
              h("li", {}, "Writing: se escribe sin corrector y sin pegar texto."),
              h("li", {}, "Speaking: 30 s para preparar y 60 s de grabación automática."),
              h("li", {}, "Recargar la página no detiene el reloj. Salir de la pestaña queda registrado en el informe."),
              h("li", {}, "Necesitas audífonos o parlantes, micrófono y unos 80 minutos sin interrupciones."))),
          h("div", { class: "fila-mic" },
            h("button", { type: "button", class: "sec", onclick: probarMic }, "🎙️ Probar micrófono"), estadoMic),
          h("label", { class: "check" }, acepto, " Leí las reglas y estoy listo para empezar."),
          error,
          h("button", { type: "submit", class: "pri grande" }, "Empezar examen")),
        hist.length ? historial(hist) : null,
        h("p", { class: "centrado" }, h("a", { href: "ejemplo-b2.html" }, "¿Cómo se ve un nivel B2? Mira los intentos de ejemplo de Cow →")),
        h("footer", { class: "creditos" },
          "Audios de Listening: VOA Learning English (dominio público), learningenglish.voanews.com. ",
          "Simulacro de práctica no oficial; no está afiliado a iTEP International.")));
  }
  function historial(hist) {
    return h("section", { class: "tarjeta" },
      h("h2", {}, "Intentos anteriores en este equipo"),
      h("table", { class: "tabla" },
        h("thead", {}, h("tr", {}, ["Fecha", "Nombre", "Simulacro", "Global", "Nivel", "Resultado"].map((t) => h("th", {}, t)))),
        h("tbody", {}, hist.slice(-15).reverse().map((x) => h("tr", {},
          h("td", {}, new Date(x.fecha).toLocaleString()), h("td", {}, x.nombre), h("td", {}, x.simId),
          h("td", {}, x.global ?? "—"), h("td", {}, x.nivel ? `${x.nivel} (${x.mcer})` : "—"),
          h("td", {}, x.aprueba == null ? "Pendiente" : x.aprueba ? "Aprobado" : "Reprobado"))))));
  }
  function enCurso() {
    app.append(h("main", { class: "inicio" },
      h("section", { class: "tarjeta" },
        h("h1", {}, "Hay un examen en curso"),
        h("p", {}, `${S.nombre} · Simulacro ${S.simId} · sección: ${pasoActual().nombre}`),
        h("p", { class: "nota" }, "El reloj de la sección siguió corriendo mientras la página estuvo cerrada."),
        h("div", { class: "acciones" },
          h("button", { class: "pri", onclick: () => (S.fase === "run" ? correr() : intro()) }, "Continuar"),
          h("button", { class: "sec peligro", onclick: () => { if (confirm("Se termina el examen ahora y se califica lo que hayas respondido. ¿Seguro?")) terminar(); } }, "Terminar y calificar")))));
  }

  // ---------- pantalla de instrucciones de cada sección ----------
  const INSTR = {
    grammar: (s) => [`${s.grammar.items.length} preguntas. Completa la oración o identifica la parte incorrecta.`, "Puedes moverte entre las preguntas de esta sección mientras quede tiempo."],
    listening: (s, i) => [
      i === 0 ? "Vas a escuchar una conversación. Puedes reproducirla máximo 2 veces." : "Vas a escuchar una charla. Solo se reproduce UNA vez.",
      "Primero escuchas el audio; luego pulsas «Siguiente» y aparecen las preguntas. Al pasar a las preguntas ya no puedes volver a escucharlo.",
      "El audio no se puede pausar ni adelantar.",
      `${s.listening[i].preguntas.length} preguntas.`],
    reading: (s, i) => [`Lee el texto y responde ${s.reading[i].preguntas.length} preguntas.`, "El texto desaparece cuando se acaba el tiempo."],
    writing: (s) => [`Escribe entre ${s.writing.min} y ${s.writing.max} palabras.`, "Sin corrector ortográfico y sin pegar texto. Se entrega sola al acabar el tiempo."],
    speaking: (s) => [`Tendrás ${s.speaking.preparacion} s para preparar tu respuesta y luego ${s.speaking.respuesta} s de grabación.`, "La grabación empieza sola. Habla claro y continuo hasta que termine el tiempo."],
  };
  function intro() {
    limpiar();
    const sim = simActual();
    const p = pasoActual();
    app.append(cabecera(p.nombre, false),
      h("main", { class: "centro" },
        h("section", { class: "tarjeta" },
          h("h1", {}, p.nombre),
          h("p", { class: "tiempo-grande" }, `Tiempo: ${mmss(p.tiempo * 1000)}`),
          h("ul", {}, INSTR[p.k](sim, p.i).map((t) => h("li", {}, t))),
          h("button", { class: "pri grande", onclick: comenzarPaso }, "Comenzar sección"))));
  }
  function comenzarPaso() {
    S.fase = "run";
    S.fin = ahora() + pasoActual().tiempo * 1000;
    if (pasoActual().k === "speaking") S.speaking = "consumido";
    guardar();
    correr();
  }
  function siguiente() {
    if (grabador) return; // el speaking cierra solo
    S.paso += 1;
    S.fase = "intro";
    guardar();
    if (S.paso >= pasos(simActual()).length) terminar();
    else intro();
  }
  function correr() {
    limpiar();
    const p = pasoActual();
    if (S.fin <= ahora() && p.k !== "speaking") return siguiente();
    ({ grammar: vistaGrammar, listening: vistaListening, reading: vistaReading, writing: vistaWriting, speaking: vistaSpeaking })[p.k](p);
  }
  // faltan(): devuelve un texto con lo que falta, o null si la sección se puede terminar.
  function botonTerminar(faltan) {
    const aviso = h("p", { class: "error", role: "alert" });
    const boton = h("button", {
      class: "pri", onclick: () => {
        const f = faltan ? faltan() : null;
        if (f) { aviso.textContent = f; return; }
        aviso.textContent = "";
        if (confirm("¿Terminar esta sección? No podrás volver a ella.")) siguiente();
      },
    }, "Terminar sección →");
    return h("div", { class: "terminar" }, aviso, boton);
  }
  // Para preguntas de opción múltiple: lista los números sin responder.
  function faltanPreguntas(claves) {
    return () => {
      const sin = claves.map((k, i) => (S.resp[k] == null ? i + 1 : null)).filter((x) => x != null);
      if (!sin.length) return null;
      return sin.length === 1 ? `Te falta responder la pregunta ${sin[0]}.` : `Te faltan ${sin.length} preguntas: ${sin.join(", ")}.`;
    };
  }

  // ---------- preguntas de opción múltiple ----------
  function pregunta(clave, q, num) {
    const nombre = `q-${clave}`;
    const enunciado = q.partes
      ? h("p", { class: "enunciado" }, q.partes.map((t, i) => [h("span", { class: "subrayado" }, t, h("sup", {}, letras[i])), " "]), q.final || "")
      : h("p", { class: "enunciado" }, q.enunciado);
    const opciones = q.partes ? q.partes.map((t, i) => `${t}`) : q.opciones;
    return h("fieldset", { class: "pregunta" },
      h("legend", {}, `${num}. `, q.partes ? "Elige la parte que tiene un error." : ""),
      enunciado,
      h("div", { class: "opciones" }, opciones.map((o, i) => {
        const inp = h("input", { type: "radio", name: nombre, value: i, checked: S.resp[clave] === i ? true : null,
          onchange: () => { S.resp[clave] = i; guardar(); document.dispatchEvent(new Event("respondio")); } });
        return h("label", { class: "opcion" }, inp, h("b", {}, letras[i]), " ", o);
      })));
  }

  function vistaGrammar(p) {
    const items = simActual().grammar.items;
    let idx = 0;
    const cont = h("div", { class: "una" });
    const mapa = h("nav", { class: "mapa", "aria-label": "Preguntas" });
    const pintar = () => {
      cont.replaceChildren(pregunta(`g-${idx}`, items[idx], idx + 1),
        h("div", { class: "acciones" },
          h("button", { class: "sec", disabled: idx === 0 || null, onclick: () => { idx--; pintar(); } }, "← Anterior"),
          idx < items.length - 1
            ? h("button", { class: "pri", onclick: () => { idx++; pintar(); } }, "Siguiente →")
            : botonTerminar(faltanPreguntas(items.map((_, i) => `g-${i}`)))));
      mapa.replaceChildren(...items.map((_, i) => h("button", {
        class: `num ${S.resp[`g-${i}`] != null ? "resp" : ""} ${i === idx ? "act" : ""}`,
        onclick: () => { idx = i; pintar(); }, "aria-label": `Pregunta ${i + 1}`,
      }, i + 1)));
    };
    document.addEventListener("respondio", pintarMapa);
    function pintarMapa() { mapa.querySelectorAll(".num").forEach((b, i) => b.classList.toggle("resp", S.resp[`g-${i}`] != null)); }
    pintar();
    app.append(cabecera(p.nombre, true), h("main", { class: "centro" }, mapa, cont));
    arrancarReloj(siguiente);
  }

  // Listening en dos pantallas: primero el audio; con "Siguiente" se pasa a las preguntas
  // y ya no se puede volver a escuchar (aunque queden reproducciones).
  function vistaListening(p) {
    const parte = simActual().listening[p.i];
    const kp = `l${p.i}`;
    S.lfase = S.lfase || {};
    if (S.lfase[kp] === "preguntas") return listeningPreguntas(p, parte, kp);
    const quedan = () => parte.reproducciones - (S.plays[kp] || 0);
    const barra = h("div", { class: "progreso" }, h("div", { class: "lleno" }));
    const estado = h("p", { class: "nota", "aria-live": "polite" });
    const boton = h("button", { class: "pri grande", onclick: reproducir });
    const seguir = h("button", { class: "pri", onclick: irAPreguntas }, "Siguiente: ir a las preguntas →");
    const pintar = (sonando) => {
      boton.disabled = sonando || quedan() <= 0;
      boton.textContent = sonando ? "🔊 Reproduciendo…" : quedan() > 0 ? `▶ Reproducir audio (te quedan ${quedan()})` : "Ya no quedan reproducciones";
      seguir.disabled = !(S.plays[kp] > 0);
    };
    function reproducir() {
      if (quedan() <= 0 || audioActual) return;
      S.plays[kp] = (S.plays[kp] || 0) + 1; // se gasta al empezar, aunque recargues
      guardar();
      const a = new Audio(parte.audio);
      audioActual = a;
      a.preload = "auto";
      a.ontimeupdate = () => { if (a.duration) barra.firstChild.style.width = `${(100 * a.currentTime) / a.duration}%`; };
      a.onpause = () => { if (!a.ended && audioActual === a) a.play().catch(() => {}); };
      a.onended = () => {
        audioActual = null;
        barra.firstChild.style.width = "100%";
        estado.textContent = quedan() > 0
          ? "Audio terminado. Puedes escucharlo otra vez o pulsar «Siguiente» para ir a las preguntas."
          : "Audio terminado. Pulsa «Siguiente» para ir a las preguntas.";
        pintar(false);
      };
      a.onerror = () => { audioActual = null; estado.textContent = "No se pudo cargar el audio. Avísale a tu docente."; pintar(false); };
      a.play().catch(() => { estado.textContent = "El navegador bloqueó el audio; vuelve a pulsar."; S.plays[kp]--; audioActual = null; guardar(); pintar(false); });
      pintar(true);
      estado.textContent = "Escucha con atención. Las preguntas vienen después del audio.";
    }
    function irAPreguntas() {
      if (!(S.plays[kp] > 0)) return;
      if (audioActual && !confirm("El audio todavía no termina. Si sigues, se detiene y no podrás volver a escucharlo. ¿Ir a las preguntas?")) return;
      if (!audioActual && quedan() > 0 && !confirm("Todavía puedes escuchar el audio otra vez. Si sigues, ya no podrás volver a escucharlo. ¿Ir a las preguntas?")) return;
      S.lfase[kp] = "preguntas";
      guardar();
      correr(); // limpia (detiene el audio) y muestra las preguntas con el mismo reloj
    }
    pintar(false);
    estado.textContent = S.plays[kp] > 0
      ? "Ya escuchaste el audio. Pulsa «Siguiente» para ir a las preguntas."
      : "Pulsa «Reproducir» cuando estés listo. Las preguntas vienen después del audio.";
    app.append(cabecera(p.nombre, true),
      h("main", { class: "centro" },
        h("section", { class: "tarjeta audio" },
          h("h2", {}, parte.titulo), h("p", { class: "nota" }, parte.contexto), boton, barra, estado),
        h("div", { class: "acciones" }, seguir)));
    arrancarReloj(siguiente);
  }
  function listeningPreguntas(p, parte, kp) {
    const claves = parte.preguntas.map((_, i) => `${kp}-${i}`);
    app.append(cabecera(p.nombre, true),
      h("main", { class: "centro" },
        h("section", { class: "tarjeta" }, h("h2", {}, parte.titulo), h("p", { class: "nota" }, "Responde las preguntas sobre el audio que escuchaste. El audio ya no se puede volver a reproducir.")),
        h("div", { class: "preguntas" }, parte.preguntas.map((q, i) => pregunta(claves[i], q, i + 1))),
        h("div", { class: "acciones" }, botonTerminar(faltanPreguntas(claves)))));
    arrancarReloj(siguiente);
  }

  function vistaReading(p) {
    const parte = simActual().reading[p.i];
    const kp = `r${p.i}`;
    const texto = h("article", { class: "lectura", oncopy: (e) => e.preventDefault() },
      h("h2", {}, parte.titulo), parte.texto.split(/\n\s*\n/).map((par) => h("p", {}, par.trim())));
    app.append(cabecera(p.nombre, true),
      h("main", { class: "dos-col" }, texto,
        h("div", { class: "preguntas" }, parte.preguntas.map((q, i) => pregunta(`${kp}-${i}`, q, i + 1)),
          h("div", { class: "acciones" }, botonTerminar(faltanPreguntas(parte.preguntas.map((_, i) => `${kp}-${i}`)))))));
    arrancarReloj(siguiente);
  }

  function vistaWriting(p) {
    const w = simActual().writing;
    const cuenta = h("span", { class: "cuenta" });
    const area = h("textarea", {
      rows: 12, spellcheck: "false", autocomplete: "off", autocorrect: "off", autocapitalize: "off",
      "aria-label": "Tu respuesta", onpaste: (e) => e.preventDefault(), ondrop: (e) => e.preventDefault(),
      oninput: () => { S.writing = area.value; pintar(); guardar(); },
    });
    area.value = S.writing || "";
    const pintar = () => {
      const n = contarPalabras(area.value);
      cuenta.textContent = `${n} palabras (meta ${w.min}–${w.max})`;
      cuenta.className = `cuenta ${n < w.min ? "bajo" : n > w.max ? "alto" : "ok"}`;
    };
    pintar();
    app.append(cabecera(p.nombre, true),
      h("main", { class: "centro" },
        h("section", { class: "tarjeta" }, h("h2", {}, "Tarea"), w.consigna.split("\n").map((l) => h("p", {}, l))),
        area, h("div", { class: "acciones" }, cuenta, botonTerminar(() =>
          contarPalabras(area.value) < 10 ? `Escribe tu respuesta antes de terminar (meta: ${w.min}–${w.max} palabras).` : null))));
    area.focus();
    arrancarReloj(() => { S.writing = area.value; guardar(); siguiente(); });
  }

  // ---------- Speaking: grabación WAV 16 kHz mono ----------
  async function iniciarGrabador() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    const ctx = new AudioContext();
    const src = ctx.createMediaStreamSource(stream);
    const proc = ctx.createScriptProcessor(4096, 1, 1);
    const an = ctx.createAnalyser();
    const trozos = [];
    proc.onaudioprocess = (e) => trozos.push(new Float32Array(e.inputBuffer.getChannelData(0)));
    src.connect(an); src.connect(proc); proc.connect(ctx.destination);
    return {
      an,
      async parar() {
        proc.disconnect(); src.disconnect();
        stream.getTracks().forEach((t) => t.stop());
        const rate = ctx.sampleRate;
        await ctx.close();
        return wav(trozos, rate);
      },
    };
  }
  function wav(trozos, rate) {
    const total = trozos.reduce((n, t) => n + t.length, 0);
    const datos = new Float32Array(total);
    let o = 0; for (const t of trozos) { datos.set(t, o); o += t.length; }
    const destino = 16000, paso = rate / destino, n = Math.floor(total / paso);
    const buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
    const str = (p, s) => [...s].forEach((c, i) => v.setUint8(p + i, c.charCodeAt(0)));
    str(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); str(8, "WAVE"); str(12, "fmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, destino, true); v.setUint32(28, destino * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    str(36, "data"); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) {
      const s = Math.max(-1, Math.min(1, datos[Math.floor(i * paso)]));
      v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    }
    return new Blob([buf], { type: "audio/wav" });
  }
  function vistaSpeaking(p) {
    const sp = simActual().speaking;
    const inicioGrab = S.fin - sp.respuesta * 1000;
    const fase = h("p", { class: "fase" });
    const nivel = h("div", { class: "vu" }, h("div", { class: "lleno" }));
    const reloj2 = h("p", { class: "tiempo-grande" });
    app.append(cabecera(p.nombre, false),
      h("main", { class: "centro" },
        h("section", { class: "tarjeta" }, h("h2", {}, "Pregunta"), sp.consigna.split("\n").map((l) => h("p", {}, l))),
        h("section", { class: "tarjeta audio" }, fase, reloj2, nivel)));
    if (ahora() > inicioGrab) {
      // Recargó durante la grabación: la respuesta se perdió, como en el examen real.
      S.speaking = "perdido"; guardar();
      fase.textContent = "La grabación se interrumpió al recargar la página. El Speaking se califica con lo que exista.";
      return setTimeout(siguiente, 2500);
    }
    let grabando = false;
    const bucle = async () => {
      const t = ahora();
      if (!grabando && t >= inicioGrab) {
        grabando = true;
        try {
          grabador = await iniciarGrabador();
          fase.textContent = "🔴 Grabando: habla ahora";
          fase.classList.add("rec");
          const buf = new Float32Array(grabador.an.fftSize);
          const vu = () => {
            if (!grabador) return;
            grabador.an.getFloatTimeDomainData(buf);
            let m = 0; for (const x of buf) m = Math.max(m, Math.abs(x));
            nivel.firstChild.style.width = `${Math.min(100, m * 180)}%`;
            medidor = requestAnimationFrame(vu);
          };
          vu();
        } catch {
          fase.textContent = "No hay acceso al micrófono. El Speaking queda en 0.";
          S.speaking = "sin-microfono"; guardar();
        }
      }
      if (!grabando) {
        fase.textContent = "Preparación: piensa tu respuesta";
        reloj2.textContent = mmss(inicioGrab - t);
      } else {
        reloj2.textContent = mmss(S.fin - t);
      }
      if (t >= S.fin) {
        clearInterval(tick); tick = null;
        if (grabador) {
          const g = grabador; grabador = null;
          fase.textContent = "Guardando grabación…";
          const blob = await g.parar();
          await idbPut("speaking", blob);
          S.speaking = "grabado"; guardar();
        }
        siguiente();
      }
    };
    tick = setInterval(bucle, 200);
    bucle();
  }

  // ---------- calificación ----------
  const MOTIVOS = {
    "sin-microfono": "No se pudo usar el micrófono durante el examen (el navegador no dio permiso o no hay micrófono), así que no hubo grabación.",
    perdido: "La grabación se interrumpió porque la página se recargó o se cerró mientras grababas.",
    consumido: "La sección empezó pero no se guardó ninguna grabación.",
    pendiente: "No se llegó a la sección de Speaking.",
  };

  function puntajeMC(items, clave) {
    const banda = {};
    let ok = 0;
    items.forEach((q, i) => {
      const b = (banda[q.nivel] ||= { n: 0, ok: 0 });
      b.n++;
      if (S.resp[clave(i)] === q.correcta) { b.ok++; ok++; }
    });
    // valor de cada banda: acierto corregido por azar / dominio, tope 1
    const val = C.BANDAS.map((b) => {
      const x = banda[b];
      if (!x) return null;
      const corregido = Math.max(0, (x.ok / x.n - C.AZAR) / (1 - C.AZAR));
      return Math.min(1, corregido / C.DOMINIO);
    });
    // una banda sin preguntas (p. ej. A1 en Reading) toma el mejor valor de las bandas superiores
    for (let i = val.length - 1; i >= 0; i--) {
      if (val[i] == null) val[i] = Math.max(0, ...val.slice(i + 1).filter((v) => v != null));
    }
    return { ok, n: items.length, puntaje: r1(val.reduce((a, v) => a + v, 0)) };
  }
  function calificarMC() {
    const sim = simActual();
    const g = puntajeMC(sim.grammar.items, (i) => `g-${i}`);
    const lItems = [...sim.listening[0].preguntas, ...sim.listening[1].preguntas];
    const n0 = sim.listening[0].preguntas.length;
    const l = puntajeMC(lItems, (i) => (i < n0 ? `l0-${i}` : `l1-${i - n0}`));
    const rItems = [...sim.reading[0].preguntas, ...sim.reading[1].preguntas];
    const m0 = sim.reading[0].preguntas.length;
    const r = puntajeMC(rItems, (i) => (i < m0 ? `r0-${i}` : `r1-${i - m0}`));
    return { grammar: g, listening: l, reading: r };
  }
  async function llamarWorker(ruta, cuerpo) {
    let res;
    try {
      res = await fetch(C.WORKER_URL.replace(/\/$/, "") + ruta, { method: "POST", body: cuerpo, headers: cuerpo instanceof FormData ? {} : { "content-type": "application/json" } });
    } catch {
      throw new Error("Sin conexión con el calificador (revisa tu internet y pulsa «Reintentar calificación»)");
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Error ${res.status}`);
    return data;
  }
  async function calificarWriting() {
    const w = simActual().writing;
    const texto = (S.writing || "").trim();
    const palabras = contarPalabras(texto);
    if (palabras < 10) return { puntaje: 0, criterios: [], comentario: "No hubo respuesta suficiente para calificar (menos de 10 palabras).", palabras };
    if (!C.WORKER_URL) throw new Error("Calificación automática aún no activada");
    const r = await llamarWorker("/grade/writing", JSON.stringify({ codigo: S.codigo, consigna: w.consigna, texto, palabras, min: w.min, max: w.max }));
    return { ...r, palabras };
  }
  async function calificarSpeaking() {
    const sp = simActual().speaking;
    if (S.speaking !== "grabado") return { puntaje: 0, criterios: [], comentario: MOTIVOS[S.speaking] || "No hay grabación.", transcripcion: "", sinGrabacion: true };
    if (!C.WORKER_URL) throw new Error("Calificación automática aún no activada");
    const blob = await idbGet("speaking");
    if (!blob) return { puntaje: 0, criterios: [], comentario: "No se encontró la grabación en este equipo.", transcripcion: "" };
    const f = new FormData();
    f.append("audio", blob, "respuesta.wav");
    f.append("consigna", sp.consigna);
    f.append("segundos", String(sp.respuesta));
    f.append("codigo", S.codigo);
    return llamarWorker("/grade/speaking", f);
  }
  async function terminar() {
    clearInterval(tick); tick = null;
    S.terminado = true;
    S.finExamen = S.finExamen || new Date().toISOString();
    S.calif.mc = calificarMC();
    guardar();
    document.exitFullscreen?.().catch(() => {});
    resultados();
    await calificarAbiertas();
  }
  async function calificarAbiertas() {
    const tareas = [];
    for (const [k, fn] of [["writing", calificarWriting], ["speaking", calificarSpeaking]]) {
      if (S.calif[k] && !S.calif[k].error) continue;
      S.calif[k] = { cargando: true };
      tareas.push(fn().then((r) => (S.calif[k] = r)).catch((e) => (S.calif[k] = { error: e.message })));
    }
    resultados();
    await Promise.all(tareas);
    guardar();
    registrarHistorial();
    resultados();
  }
  function global() {
    const c = S.calif;
    const v = [c.mc.grammar.puntaje, c.mc.listening.puntaje, c.mc.reading.puntaje, c.writing?.puntaje, c.speaking?.puntaje];
    if (v.some((x) => typeof x !== "number")) return null;
    return r1(v.reduce((a, b) => a + b, 0) / v.length);
  }
  function registrarHistorial() {
    const g = global();
    const hist = JSON.parse(localStorage.getItem(HIST) || "[]");
    const reg = { fecha: S.finExamen, nombre: S.nombre, simId: S.simId, global: g };
    if (g != null) { const c = clasif(g); Object.assign(reg, { nivel: c.nivel, mcer: c.mcer, aprueba: c.aprueba }); }
    const i = hist.findIndex((x) => x.fecha === reg.fecha && x.nombre === reg.nombre);
    if (i >= 0) hist[i] = reg; else hist.push(reg);
    localStorage.setItem(HIST, JSON.stringify(hist));
  }

  // ---------- resultados ----------
  function resultados() {
    limpiar();
    const c = S.calif;
    if (!c.mc) c.mc = calificarMC();
    const g = global();
    const cl = g != null ? clasif(g) : null;
    const fila = (nombre, x, extra) => h("tr", {},
      h("th", {}, nombre),
      h("td", { class: "num-g" }, typeof x?.puntaje === "number" ? x.puntaje.toFixed(1) : x?.cargando ? "Calificando…" : x?.error ? "Error" : "—"),
      h("td", {}, typeof x?.puntaje === "number" ? mcer(x.puntaje) : ""),
      h("td", { class: "nota" }, extra || ""));
    const pendientes = ["writing", "speaking"].filter((k) => c[k]?.error);
    app.append(h("main", { class: "centro resultados" },
      h("section", { class: "tarjeta" },
        h("p", { class: "nota" }, `${S.nombre} · Simulacro ${S.simId} · ${new Date(S.finExamen || Date.now()).toLocaleString()}`),
        cl
          ? h("div", { class: `veredicto ${cl.aprueba ? "ok" : "mal"}` },
              h("div", {}, h("span", { class: "grande-num" }, `Nivel ${cl.nivel}`), h("span", {}, ` ${cl.mcer}`)),
              h("div", { class: "sello" }, cl.aprueba ? "APROBADO" : "REPROBADO"),
              h("p", {}, `Puntaje global iTEP: ${g.toFixed(1)} / 6 (MCER ${mcer(g)}). Se aprueba desde el nivel 3 (A2).`))
          : h("div", { class: "veredicto pend" }, h("p", {}, pendientes.length ? "Falta calificar Writing o Speaking." : "Calificando Writing y Speaking…")),
        h("table", { class: "tabla" },
          h("thead", {}, h("tr", {}, ["Habilidad", "iTEP 0–6", "MCER", "Detalle"].map((t) => h("th", {}, t)))),
          h("tbody", {},
            fila("Grammar", c.mc.grammar, `${c.mc.grammar.ok}/${c.mc.grammar.n} correctas`),
            fila("Listening", c.mc.listening, `${c.mc.listening.ok}/${c.mc.listening.n} correctas`),
            fila("Reading", c.mc.reading, `${c.mc.reading.ok}/${c.mc.reading.n} correctas`),
            fila("Writing", c.writing, c.writing?.palabras != null ? `${c.writing.palabras} palabras` : c.writing?.error),
            fila("Speaking", c.speaking, detalleSpeaking(c.speaking)))),
        S.cambiosPestana ? h("p", { class: "aviso" }, `Salidas de la pestaña o recargas durante el examen: ${S.cambiosPestana}.`) : null,
        pendientes.length && !C.WORKER_URL ? h("p", { class: "aviso" }, "La calificación automática de Writing y Speaking todavía no está activada en esta página. Tus respuestas y tu grabación quedaron guardadas en este equipo: cuando el docente la active, vuelve a esta página y pulsa «Reintentar calificación».") : null,
        pendientes.length ? h("button", { class: "pri", onclick: calificarAbiertas }, "Reintentar calificación") : null),
      detalleAbierta("Writing", c.writing, S.writing),
      detalleAbierta("Speaking", c.speaking, c.speaking?.transcripcion),
      revisionMC(),
      h("div", { class: "acciones no-print" },
        h("button", { class: "sec", onclick: () => window.print() }, "Imprimir / guardar PDF"),
        h("button", { class: "sec", onclick: descargar }, "Descargar resultados (JSON)"),
        h("a", { class: "boton-sec", href: `ejemplo-b2.html?sim=${S.simId}` }, "Ver el intento B2 de referencia"),
        h("button", { class: "pri", onclick: () => { if (confirm("¿Cerrar estos resultados y volver al inicio? Quedan guardados en el historial.")) { S = null; localStorage.removeItem(KEY); inicio(); } } }, "Volver al inicio"))));
  }
  function detalleSpeaking(x) {
    if (!x || x.cargando) return "";
    if (x.error) return x.error;
    if (x.sinGrabacion || (!x.metricas && !x.criterios?.length)) return "Sin grabación: ver motivo abajo";
    const m = x.metricas;
    if (!m) return "";
    if (!m.palabras) return "No se detectó voz en la grabación";
    return `${m.segundos_con_voz} s hablando · ${m.palabras} palabras · ${m.palabras_por_minuto} pal./min`;
  }
  function detalleAbierta(nombre, x, texto) {
    if (!x || x.cargando || x.error) return null;
    return h("section", { class: "tarjeta" },
      h("h2", {}, `${nombre}: ${x.puntaje.toFixed(1)} / 6`),
      x.criterios?.length ? h("table", { class: "tabla" },
        h("tbody", {}, x.criterios.map((k) => h("tr", {}, h("th", {}, k.nombre), h("td", { class: "num-g" }, Number(k.puntaje).toFixed(1)), h("td", {}, k.comentario))))) : null,
      x.metricas ? h("p", { class: "nota" }, `Duración con voz: ${x.metricas.segundos_con_voz} s · palabras: ${x.metricas.palabras} · velocidad: ${x.metricas.palabras_por_minuto} ppm · pausas largas: ${x.metricas.pausas_largas}`) : null,
      h("p", {}, (x.comentario || "").replace(/^No hay grabación \((.+)\)\.$/, (_, k) => MOTIVOS[k] || "No hay grabación.")),
      texto ? h("details", {}, h("summary", {}, nombre === "Speaking" ? "Transcripción de tu respuesta" : "Tu texto"), h("p", { class: "texto-usuario" }, texto)) : null);
  }
  function revisionMC() {
    const sim = simActual();
    const bloque = (titulo, items, clave) => h("details", {},
      h("summary", {}, titulo),
      h("ol", { class: "revision" }, items.map((q, i) => {
        const r = S.resp[clave(i)];
        const ops = q.partes || q.opciones;
        const bien = r === q.correcta;
        return h("li", { class: bien ? "bien" : "malo" },
          h("p", {}, q.partes ? q.partes.join(" ") + (q.final || "") : q.enunciado),
          h("p", { class: "nota" }, `Tu respuesta: ${r != null ? `${letras[r]}. ${ops[r]}` : "sin responder"} · Correcta: ${letras[q.correcta]}. ${ops[q.correcta]} · Nivel ${q.nivel}`),
          q.explicacion ? h("p", { class: "nota" }, q.explicacion) : null);
      })));
    return h("section", { class: "tarjeta no-print-detalle" },
      h("h2", {}, "Revisión de respuestas"),
      bloque("Grammar", sim.grammar.items, (i) => `g-${i}`),
      sim.listening.map((l, j) => bloque(`Listening · Parte ${j + 1}: ${l.titulo}`, l.preguntas, (i) => `l${j}-${i}`)),
      sim.reading.map((l, j) => bloque(`Reading · Parte ${j + 1}: ${l.titulo}`, l.preguntas, (i) => `r${j}-${i}`)),
      h("p", { class: "nota" }, ...sim.listening.map((l) => [`Audio: “${l.fuente.titulo}”, VOA Learning English. `])));
  }
  function descargar() {
    const g = global();
    const datos = { ...S, global: g, clasificacion: g != null ? clasif(g) : null };
    delete datos.codigo;
    const a = h("a", { href: URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" })), download: `itep-sim${S.simId}-${S.nombre.replace(/\W+/g, "_")}.json` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  // ---------- protecciones de examen ----------
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && S && !S.terminado && S.fase === "run") { S.cambiosPestana++; guardar(); }
  });
  window.addEventListener("beforeunload", (e) => { if (S && !S.terminado && S.fase === "run") { e.preventDefault(); e.returnValue = ""; } });
  history.pushState(null, "", location.href);
  window.addEventListener("popstate", () => history.pushState(null, "", location.href));
  document.addEventListener("contextmenu", (e) => { if (S && !S.terminado) e.preventDefault(); });

  // Mezcla determinista de opciones (misma semilla = mismo orden en cada recarga),
  // para que la letra correcta no siga un patrón. Las de "identificar el error" no se mezclan.
  function mezclar(sim, id) {
    let semilla = id * 7919 + 17;
    const azar = () => ((semilla = (semilla * 48271) % 2147483647) / 2147483647);
    const todas = [sim.grammar.items, ...sim.listening.map((l) => l.preguntas), ...sim.reading.map((r) => r.preguntas)].flat();
    for (const q of todas) {
      if (!q.opciones || q.mezclada) continue;
      const orden = q.opciones.map((_, i) => i);
      for (let i = orden.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [orden[i], orden[j]] = [orden[j], orden[i]]; }
      q.opciones = orden.map((i) => q.opciones[i]);
      q.correcta = orden.indexOf(q.correcta);
      q.mezclada = true;
    }
  }
  for (const [id, sim] of Object.entries(SIMS)) mezclar(sim, Number(id));

  if (!Object.keys(SIMS).length) {
    app.textContent = "No se encontraron los datos de los simulacros (carpeta data/).";
  } else if (S && !SIMS[S.simId]) {
    S = null; localStorage.removeItem(KEY); inicio();
  } else {
    inicio();
  }
})();
