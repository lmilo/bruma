# Layout — Bruma

## Landing (`/`)

Una columna, ancho de lectura `max-w-6xl`, sin sidebar — es una pieza de
marketing, no una app. Cada sección es full-bleed en el fondo (gradiente de
niebla) con el contenido centrado adentro.

1. **Hero** — asimétrico, no centrado clásico: el titular y el CTA ocupan la
   mitad izquierda (60%), el lienzo 3D de niebla vive a la derecha y se
   desborda ligeramente fuera del contenedor (`overflow: visible`, el canvas
   sangra hacia el borde). En móvil el 3D pasa detrás del texto como fondo
   atenuado, no se apila debajo — un lienzo 3D angosto se ve peor que uno
   ausente.
2. **El problema** — tres columnas cortas (async caótico / nadie sabe qué se
   decidió / standups que se sienten reunión), sin íconos genéricos de check:
   cada una es una tarjeta de vidrio con un solo dato concreto ("47 mensajes
   de Slack para saber si alguien está trabado").
3. **El producto** — tres bloques alternados imagen-texto / texto-imagen
   (zigzag), uno por feature (standup async, resumen IA, bitácora buscable).
   Screenshots reales del dashboard, no mockups genéricos de navegador.
4. **Pricing** — dos tarjetas (Free/Pro) lado a lado, la de Pro con el borde
   en `--acento` y ligeramente elevada (`translateY(-8px)` en desktop). El
   límite de Free se declara con el número exacto (3 miembros, 20 resultados
   de búsqueda), no con "límite de uso".
5. **CTA final + footer** — footer simple, sin sitemap de 40 links: Bruma no
   finge ser una empresa de 200 personas.

Breakpoint único relevante: `768px` (móvil vs. resto). El hero es el único
lugar donde el layout cambia de verdad; el resto ya es una columna en
cualquier ancho.

## Dashboard (`/dashboard/**`)

Layout de app, no de marketing: sidebar fija a la izquierda (`240px`,
colapsa a íconos en `<1024px`, se oculta tras un botón hamburguesa en
`<768px`), contenido a la derecha con padding generoso.

- La sidebar en sí **no** es un panel de vidrio — es superficie sólida
  (`--bg-elevado`), fija, siempre nítida: es la navegación, no un dato de
  contexto. El contenido principal sí vive sobre tarjetas de vidrio.
- Encabezado de página simple: título + una acción primaria a la derecha
  (nunca un breadcrumb de tres niveles para una app de cuatro páginas).
- `/dashboard` — dos columnas en desktop (1 en móvil): formulario de standup
  de hoy a la izquierda (`sin` blur, es la tarea), lista de standups del
  equipo + botón de resumen IA a la derecha (con blur, es contexto).
- `/dashboard/decisiones` — barra de filtros en una sola fila arriba (buscar +
  tag), lista debajo. En Free, el selector de tag está visible pero
  deshabilitado con un tooltip ("disponible en Pro"), nunca oculto — ocultar
  la función es peor que mostrarla bloqueada.
- `/dashboard/metricas` — grid de 2 columnas en desktop (1 en móvil): barra de
  participación semanal a la izquierda, barra de decisiones por tag a la
  derecha. Sin cifras decorativas adicionales.
- `/dashboard/equipo` — tabla simple de miembros + tarjeta de plan actual con
  el botón de upgrade/downgrade.

Todas las páginas del dashboard comparten el mismo `app/layouts/dashboard.vue`
con la sidebar; la landing y `/login`/`/registro` usan `app/layouts/default.vue`
sin sidebar.
