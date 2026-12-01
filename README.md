# Simulacros tipo iTEP (7 exámenes)

Siete simulacros de práctica de un examen de clasificación de inglés al estilo iTEP Academic, con calificación automática de las cinco habilidades.

| Sección | Contenido | Tiempo |
|---|---|---|
| Grammar | 25 preguntas: 13 para completar y 12 para encontrar el error | 8 min |
| Listening 1 | Conversación (VOA *Let's Learn English*), máximo 2 reproducciones | duración del audio × 2 + 2:30 min |
| Listening 2 | Charla (VOA Learning English), 1 sola reproducción | duración del audio + 2:30 min |
| Reading 1 | Texto corto (unas 200 palabras), 4 preguntas | 6 min |
| Reading 2 | Texto largo (unas 340 palabras), 6 preguntas | 9 min |
| Writing | 150–200 palabras, sin corrector y sin pegar texto | 20 min |
| Speaking | 30 s para preparar y 60 s de grabación | 1:30 min |

**Reglas que copia del examen real:** orden fijo de secciones, sin volver atrás, el reloj sigue aunque se recargue la página, audio sin pausa ni adelanto, lecturas visibles solo durante su tiempo y registro de cada salida de la pestaña.

## Calificación

- **Grammar, Listening y Reading:** se califican en el navegador **por bandas**, como en una prueba de clasificación. Cada pregunta tiene un nivel (A1, A2, B1 o B2). El acierto de cada banda se corrige por azar, y cada banda dominada (70 % corregido) suma 1 punto en la escala iTEP. Responder al azar da 0. Un A2 típico obtiene ≈ 2.5, un B1 ≈ 3.4, y quien domina B2 llega al máximo de estas secciones, 4.0.
- **Writing:** Claude Opus 5.5 lo califica con una rúbrica iTEP 0–6. Los criterios son cumplimiento de la tarea, organización, gramática y vocabulario.
- **Speaking:** Whisper (Workers AI) transcribe la grabación y mide palabras por minuto, pausas y confianza del reconocimiento. Después Claude lo califica en pronunciación (estimada), fluidez, gramática, vocabulario y contenido.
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

### 2. Calificador (Cloudflare Worker, plan gratuito)
Necesitas una cuenta de Cloudflare y una clave de API de Anthropic (console.anthropic.com).

```bash
cd worker
npm install
npx wrangler login
npx wrangler secret put ANTHROPIC_API_KEY
npx wrangler secret put ACCESS_CODE   # opcional: código que das a tus estudiantes
```

Edita `ALLOWED_ORIGINS` en `worker/wrangler.toml` con `https://TU_USUARIO.github.io` y luego publica:

```bash
npx wrangler deploy
```

Copia la URL que te devuelve (`https://itep-calificador.TU_CUENTA.workers.dev`) en `WORKER_URL`, dentro de `js/config.js`. Si configuraste ACCESS_CODE, pon también `PIDE_CODIGO: true`.

**Costo aproximado:** con Claude Opus 5.5 ($4 / $20 por millón de tokens), cada examen cuesta unos USD 0,05–0,10 (Writing + Speaking). Whisper en Workers AI cabe en el plan gratuito con poco uso diario. El Worker limita las peticiones a 10 por minuto por IP.

### 3. Sin internet (respaldo)
Copia la carpeta y abre `index.html`. Todo funciona menos la calificación de Writing y Speaking, que queda "Error / reintentar" hasta que haya conexión. Las respuestas no se pierden: se califican al pulsar **Reintentar**. En algunos navegadores el micrófono no funciona al abrir el archivo localmente; para el Speaking usa la versión publicada.

## Requisitos del equipo
Chrome, Edge o Firefox recientes, audífonos o parlantes y micrófono. Calcula unos 80 minutos.

## Créditos
Ver [CREDITOS.md](CREDITOS.md). Es un simulacro de práctica **no oficial**, sin afiliación con iTEP International.
