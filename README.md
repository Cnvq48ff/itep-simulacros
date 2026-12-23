# Simulacros tipo iTEP (15 exámenes)

Quince simulacros de práctica de un examen de clasificación de inglés al estilo iTEP Academic, con calificación automática de las cinco habilidades.

| Sección | Contenido | Tiempo |
|---|---|---|
| Grammar | 25 preguntas: 13 de «qué palabra encaja» (de palabras básicas A1 a vocabulario poco conocido C1) y 12 para encontrar el error | 8 min |
| Listening 1 | Conversación (VOA *Let's Learn English*), máximo 2 reproducciones | duración del audio × 2 + 2:30 min |
| Listening 2 | Charla (VOA Learning English), 1 sola reproducción | duración del audio + 2:30 min |
| Reading 1 | Texto corto (unas 200 palabras), 4 preguntas | 6 min |
| Reading 2 | Texto largo (unas 340 palabras), 6 preguntas | 9 min |
| Writing | 150–200 palabras, sin corrector y sin pegar texto | 20 min |
| Speaking | 30 s para preparar y 60 s de grabación | 1:30 min |

**Reglas que copia del examen real:** orden fijo de secciones, sin volver atrás, el reloj sigue aunque se recargue la página, audio sin pausa ni adelanto, lecturas visibles solo durante su tiempo y registro de cada salida de la pestaña.

## Calificación

- **Grammar, Listening y Reading:** se califican en el navegador **por bandas**, como en una prueba de clasificación. Cada pregunta tiene un nivel (A1, A2, B1, B2 y, en Grammar, C1). El acierto de cada banda se corrige por azar, y cada banda dominada (70 % corregido) suma 1 punto en la escala iTEP. Responder al azar da 0. Un A2 típico obtiene ≈ 2.5, un B1 ≈ 3.4 y quien domina B2 llega a 4.0. En Grammar, conocer el vocabulario C1 puede subir hasta 5.0.
- **Writing:** lo califica una IA con una rúbrica iTEP 0–6. Los criterios son cumplimiento de la tarea, organización, gramática y vocabulario.
- **Speaking:** Whisper transcribe la grabación y mide palabras por minuto, pausas y confianza del reconocimiento. Después la IA califica pronunciación (estimada), fluidez, gramática, vocabulario y contenido.
- **Calibración:** las notas de Writing y Speaking tienen tope 5.0, porque una respuesta de 150–200 palabras o 60 s no permite demostrar C2. En pruebas reales, un texto A2 sacó 2.0, uno B1 sacó 3.8 y uno muy bueno 5.0.
- **IA usada:** por defecto **Llama 3.3 70B en Cloudflare Workers AI, gratis**. Si algún día configuras una clave de Anthropic, el Worker pasa a usar Claude, que es más riguroso pero de pago.
- **Global:** es el promedio de las 5 habilidades, igual que en iTEP, donde todas pesan lo mismo. De ahí sale el nivel MCER y la **clasificación 1–7**:

| Global iTEP | Nivel | MCER | Resultado |
|---|---|---|---|
| 0.0–1.4 | 1 | A1 | Reprobado |
| 1.5–1.9 | 2 | A1+ | Reprobado |
| 2.0–2.4 | 3 | A2 | Aprobado |
| 2.5–2.9 | 4 | A2+ | Aprobado |
| 3.0–3.4 | 5 | B1 | Aprobado |
| 3.5–3.9 | 6 | B1+ | Aprobado |
| 4.0–6.0 | 7 | B1/B2 | Aprobado |

Los cortes se cambian en `js/config.js`.

**Límite honesto:** la IA no escucha el audio. La pronunciación se estima a partir de la transcripción y de la confianza del reconocimiento de voz.

## Publicarlo

### 1. Página (GitHub Pages)
1. Sube esta carpeta a un repositorio de GitHub. Para usar Pages gratis, el repositorio debe ser público.
2. En *Settings → Pages*, elige *Deploy from a branch*, la rama `main` y la carpeta `/ (root)`.
3. La página queda en `https://TU_USUARIO.github.io/NOMBRE_REPO/`.

### 2. Calificador (Cloudflare Worker, gratis)
Solo necesitas una cuenta gratuita de Cloudflare. No pide tarjeta ni clave de API de pago.

```bash
cd worker
npm install
npx wrangler login
npx wrangler deploy
```

`ALLOWED_ORIGINS` en `worker/wrangler.toml` ya apunta a `https://cnvq48ff.github.io`. Copia la URL que te devuelve el deploy (`https://itep-calificador.TU_CUENTA.workers.dev`) en `WORKER_URL`, dentro de `js/config.js`.

**Límite gratuito:** Workers AI regala 10.000 neuronas diarias, que se reinician a las 00:00 UTC. Cada examen gasta unas 390 (Writing ≈ 170, Speaking ≈ 170 + Whisper ≈ 47), o sea, unos **25 exámenes por día**. Si se acaban, la calificación da error, pero **nunca cobra**: el estudiante pulsa «Reintentar calificación» al día siguiente y sus respuestas siguen guardadas. El Worker además limita las peticiones a 10 por minuto por IP.

Opcional: `npx wrangler secret put ACCESS_CODE` para exigir un código de acceso (y `PIDE_CODIGO: true` en `js/config.js`).

### 3. Sin internet (respaldo)
Copia la carpeta y abre `index.html`. Todo funciona menos la calificación de Writing y Speaking, que queda "Error / reintentar" hasta que haya conexión. Las respuestas no se pierden: se califican al pulsar **Reintentar**. En algunos navegadores el micrófono no funciona al abrir el archivo localmente; para el Speaking usa la versión publicada.

## Intentos de referencia (Cow, nivel B2)
`ejemplo-b2.html?sim=N` muestra un intento completo de nivel B2 para cada simulacro: respuestas, ensayo calificado por el calificador real, respuesta de Speaking y qué hace que cada habilidad sea B2. Se enlaza desde el inicio y desde los resultados de cada simulacro.

## Requisitos del equipo
Chrome, Edge o Firefox recientes, audífonos o parlantes y micrófono. Calcula unos 80 minutos.

## Créditos
Ver [CREDITOS.md](CREDITOS.md). Es un simulacro de práctica **no oficial**, sin afiliación con iTEP International.

## Licencia
El código está bajo la [licencia MIT](LICENSE): puedes usarlo, modificarlo y compartirlo si conservas el aviso de derechos y el texto de la licencia. Se entrega sin garantía.

También cubre las preguntas, lecturas y tareas originales. **No** cubre los audios de `audio/`, que son de VOA Learning English y de dominio público según sus términos (fuentes en [CREDITOS.md](CREDITOS.md)),
ni la marca iTEP, que es de iTEP International.
