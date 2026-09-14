# Tokens — Bruma

Implementación de referencia en `app/assets/css/main.css` (Tailwind v4 `@theme`
+ variables planas para lo que Tailwind no modela, como el blur de vidrio).

## Color

```css
:root {
  /* Niebla de mañana (claro) */
  --bg: #eef1f5;
  --bg-elevado: #f7f9fb;
  --vidrio: rgba(255, 255, 255, 0.55);
  --vidrio-borde: rgba(22, 34, 44, 0.10);
  --tinta: #16222c;
  --tinta-media: #4c5c68;
  --tinta-tenue: #8494a1;

  --acento: #d68a2d;      /* ambar — el sol que corta la niebla */
  --acento-fuerte: #b8721f;
  --acento-tinta: #2a1a06; /* texto sobre acento */

  --exito: #2f9e6a;
  --peligro: #c23b3b;

  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
}

:root.dark {
  /* Niebla de noche — no es el claro invertido: mismo tinte azul, otro extremo */
  --bg: #0a1016;
  --bg-elevado: #111a22;
  --vidrio: rgba(17, 26, 34, 0.55);
  --vidrio-borde: rgba(238, 243, 247, 0.10);
  --tinta: #eef3f7;
  --tinta-media: #9fb0bd;
  --tinta-tenue: #64737f;

  --acento: #e6a04a;
  --acento-fuerte: #f0ae60;
  --acento-tinta: #201404;

  --exito: #45b884;
  --peligro: #d9635f;
}
```

**Por qué ámbar y no el azul/teal que ya domina el fondo:** si el acento
compartiera familia con el fondo, dejaría de leerse como "esto es lo que hay
que mirar". El ámbar está a ~30° de hue del rojo de peligro y ~120° del verde
de éxito — lejos en ambas direcciones, para que un estado nunca se confunda
con un botón de acción.

**Límite honesto:** esta terna no pasó todavía por
`dataviz/scripts/validate_palette.js` (el validador de Delta-E para daltonismo
de la skill `dataviz`) — queda pendiente antes de escalar la paleta a más
series de un gráfico. Mientras tanto, ningún estado se comunica solo por
color: `--exito`/`--peligro` siempre van acompañados de texto o ícono (ver
`server/utils/plan.ts` y los toasts), que es la regla que de verdad no se
negocia.

## Tipografía

- **Display** (`Fraunces`, `opsz` variable, pesos 500/600) — títulos y cifras
  grandes. Un serif con carácter, no un geométrico genérico: Bruma no vende
  "productividad como estilo de vida", así que el titular no puede sonar a
  startup de gráficos de barras.
- **Cuerpo** (`IBM Plex Sans`, 400/500/600) — UI y texto largo. Comparte
  familia tipográfica con el mono de abajo, así que los formularios y los
  datos conviven sin pelear.
- **Mono** (`IBM Plex Mono`, 400/500) — fechas, conteos, tags, el `slug` del
  team. Todo lo que se lee como dato, no como prosa, va tabular.

Cargadas via `@nuxt/fonts` (Google Fonts), pesos exactos en `nuxt.config.ts`.

## Espaciado y forma

- Radio de panel: `20px` (vidrio — blando, nunca esquinas duras).
- Radio de botón/input: `10px`.
- Radio de pastilla (tag, badge): `999px`.
- Escala de espacio: la de Tailwind v4 por defecto (base 4px), sin token
  propio — no hay razón de marca para desviarse ahí.

## Vidrio (el material central)

```css
.panel-niebla {
  background: var(--vidrio);
  backdrop-filter: blur(18px) saturate(1.1);
  border: 1px solid var(--vidrio-borde);
  transition: backdrop-filter 220ms var(--ease-out), border-color 220ms var(--ease-out);
}
.panel-niebla:hover,
.panel-niebla:focus-within {
  backdrop-filter: blur(6px) saturate(1.15);
  border-color: color-mix(in oklab, var(--acento) 35%, var(--vidrio-borde));
}
```

Regla dura: **el blur vive en las tarjetas de contexto, nunca en la tarea**.
Botones, inputs y el propio formulario de standup no llevan `backdrop-filter`
— son las cosas que ya están claras.

## Movimiento

Duraciones (ver `emil-design-eng`, nunca `ease-in` en UI):

| Elemento | Duración | Easing |
|---|---|---|
| Botón, `:active` | 140ms | `--ease-out` |
| Panel de vidrio (blur on/off) | 220ms | `--ease-out` |
| Toast entra/sale | 220ms / 160ms | `--ease-out` (entra más lento que sale) |
| Transición de página (View Transitions) | 260ms | `--ease-in-out` |
| Reveal de scroll en landing | hasta 500ms | `--ease-out`, stagger 60–80ms |

Todo se anima sobre `transform`/`opacity`/`backdrop-filter`, nunca `width`,
`height` ni `top`/`left`. `prefers-reduced-motion` apaga el scroll-reveal y el
parallax del hero 3D, conserva el fade de opacidad.
