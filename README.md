# Bruma

Standups asíncronos y bitácora de decisiones para equipos remotos, con un resumen diario hecho por IA. Cada persona escribe en 30 segundos qué hizo ayer, qué hará hoy y qué la bloquea; Bruma junta todo en un resumen corto y guarda las decisiones del equipo para no perderlas en el chat.

<details>
<summary>English summary</summary>

Bruma is an async standup and decision-log SaaS for remote teams. Members post yesterday/today/blockers; Claude (Haiku 4.5) writes a team digest of at most 120 words. It has multi-tenant auth (teams, admin/member roles), a decision log with tags, a free plan paywall (3 members, 20 results) and a Postgres-backed dashboard. The AI endpoint is cost-protected: cached once per team per day, per-IP rate limit (5 per 10 min), a global daily cap (300), `max_tokens: 300`, a 15 s timeout, and a deterministic no-AI fallback. Stack: Nuxt 4, Drizzle ORM, PostgreSQL, nuxt-auth-utils, Anthropic SDK, Tailwind 4, three.js, GSAP, Vitest. MIT. Status notes at the bottom (in Spanish).

</details>

## Qué incluye

- Registro y login multi-tenant (equipos, roles admin y miembro).
- Standup diario (ayer, hoy, bloqueo) y lista del equipo.
- Resumen del equipo por IA, con respaldo sin IA.
- Bitácora de decisiones con etiquetas, y métricas.
- Plan free con tope (3 miembros, 20 resultados) y plan pro.
- Landing con hero 3D (three.js) y SEO técnico.

## Stack

Nuxt 4 · Vue 3 · Tailwind 4 · Drizzle ORM · PostgreSQL 17 · nuxt-auth-utils · Anthropic SDK · three.js · GSAP · Vitest · Docker.

## Correrlo

```bash
docker compose up -d db          # Postgres en el puerto 5453
cp .env.example .env             # completa ANTHROPIC_API_KEY (opcional: sin ella hay respaldo)
pnpm install
pnpm db:migrate && pnpm db:seed
pnpm dev                         # http://localhost:3242
```

Login de demo: el correo y la clave de `SEMILLA_EMAIL` y `SEMILLA_CLAVE` (el seed crea además dos miembros con correos `@example.com`).

Calidad: `pnpm typecheck`, `pnpm test`, `pnpm build`. El CI corre los tres y gitleaks.

## Protección de costos de la IA

`POST /api/standups/summary` → `server/utils/llm.ts`.

| Control | Valor |
|---|---|
| Caché | un resumen por equipo y día; si existe, no se llama a la IA |
| Límite por IP | 5 resúmenes cada 10 min (429 + `Retry-After`) |
| Tope global | 300 llamadas al día |
| Tope de salida | `max_tokens: 300` |
| Tiempo y reintentos | 15 s, 1 reintento |
| Entrada | cada campo del standup, máximo 500 caracteres |
| Respaldo | si la IA falla o no hay llave, se devuelve una lista determinista (no se guarda) |

El límite vive en memoria: vale para una instancia; con varias habría que moverlo a Redis. Configura además un gasto mensual máximo en la consola de Anthropic.

## Despliegue

`render.yaml` y `Dockerfile` (Render + Neon). Render free se duerme tras 15 min: la primera carga tarda ~50 s.

## Estado honesto

- Verificado: typecheck, build, 13 tests, login, standup, resumen (con respaldo, sin llave), decisiones, equipo, métricas y vista móvil de 390 px, sin errores de consola.
- Sin verificar: una llamada real a Claude (no había llave).
- El video demo de la landing (`public/videos/demo.mp4`, 11 MB) no está en el repo: se genera desde `video/` con Remotion.
- Sin demo desplegada ni suite e2e.

## Licencia

MIT, ver [LICENSE](LICENSE).
