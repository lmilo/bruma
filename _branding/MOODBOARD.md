# Moodboard — Bruma

## Referencias de sensación (no de imitación literal)

- La calma de una mañana con neblina baja — visibilidad reducida pero no cero,
  formas que se adivinan antes de verse del todo. Esa ambigüedad controlada es
  el opuesto exacto del "todo brilla y todo se mueve" del SaaS genérico.
- Vidrio esmerilado de baño japonés: deja pasar luz y silueta, no detalle. Es
  la referencia física del material de UI, más que cualquier tendencia de
  diseño de producto.
- El instante justo en que el sol empieza a quemar la niebla — no niebla
  cerrada, no cielo despejado, el momento intermedio. Ahí vive la paleta:
  fondos fríos y apagados, un único punto cálido.

## Lo que NO es la referencia

- Nubes de clip-art, esponjosas y blancas sobre cielo azul — es literal y
  barato, mata la metáfora en vez de sostenerla.
- Glassmorphism "iOS 2020" de tarjetas translúcidas sobre gradiente
  morado-a-rosa — es exactamente el cliché que `frontend-design` pide evitar.
- Cualquier ilustración de "equipo remoto" con personas de stock en videollamada.

## El hero 3D

No es un objeto reconocible (no una esfera genérica "hero 3D de startup"): es
un campo volumétrico de partículas/niebla (three.js — `THREE.Points` con un
material de opacidad variable, o un shader de ruido simple tipo Perlin/simplex
sobre un plano) que se mueve lento — nunca rápido, la niebla no tiene prisa —
y dentro del cual una franja de partículas se aclara hacia el color de acento
donde "el sol la corta". Parallax sutil con el mouse (`prefers-reduced-motion`
lo apaga sin quitar el elemento). Densidad baja: menos partículas y más
espacio negativo, no un campo saturado.

## Imagen del hero (generada, `level-1-image-generator`)

Estilo **gradient-atmospheric**: mesh gradient en los tonos de `--bg`/niebla
(azul-gris apagado) con un `overlay_glow` cálido en `--acento` entrando desde
una esquina — literalmente "el sol atravesando la niebla", sin dibujar ni sol
ni nubes de forma literal. Grano sutil (evita el banding de un gradiente tan
suave). Sin texto renderizado en la imagen — el titular es HTML real, no
pixeles, para que siga siendo accesible y editable.

## Iconografía

SVG de trazo simple (stroke ~1.5–2px, esquinas suaves, sin relleno sólido
salvo el estado activo) — nunca emoji, nunca un set de íconos genérico tipo
Font Awesome de mil glifos. Un set corto y propio: standup, bloqueo, decisión,
equipo, plan. Cinco o seis íconos, no una librería entera.
