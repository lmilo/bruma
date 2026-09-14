# Marca — Bruma

## Qué es esto

Un equipo remoto no comparte oficina, comparte niebla. Nadie ve lo que hicieron
los demás ayer, por qué se decidió lo que se decidió hace tres semanas, ni si
alguien está trabado ahora mismo. Esa información existe — está repartida entre
un canal de Slack, la memoria de alguien y un hilo de Notion que nadie vuelve a
abrir — pero no se puede *ver*.

Bruma no es una herramienta de gestión de proyectos más. Es **lo que despeja**:
un standup async de treinta segundos por persona, un resumen que el equipo no
tuvo que escribir, y una bitácora de decisiones que se puede buscar en vez de
recordar. El producto no le pide al equipo que se organice mejor. Le quita la
niebla de encima.

## A quién le habla

**Quien lidera el equipo** (o simplemente lo mantiene cuerdo) abre Bruma una vez
al día, lee el resumen, y sabe en dos minutos lo que le habría tomado media hora
de mensajes directos. No quiere otro dashboard con veinte métricas — quiere una
respuesta a "¿cómo va el equipo hoy?" sin tener que perseguir a nadie.

**Quien está en el equipo** escribe su standup en el celular entre tareas, sin
login raro ni formularios de diez campos. Ayer, hoy, algún bloqueo si lo hay.
Treinta segundos, y ya no tiene que repetirlo en una llamada.

De ahí sale la jerarquía del sistema: **el formulario de standup no puede pedir
nada que no quepa en una frase**, y el panel de decisiones puede ser denso,
porque a eso sí se vuelve a propósito, a buscar.

## Tono

Se tutea, pero sin la euforia de "growth hacker" del SaaS genérico. Bruma no
está vendiendo productividad como estilo de vida — está resolviendo un problema
concreto y quiere sonar como alguien que ya lo resolvió, no como alguien que
todavía intenta convencerte.

- "Escribe tu standup" antes que "¡Comparte tu progreso con el equipo! 🚀".
- "El equipo hoy" antes que "Tu centro de mando de productividad".
- "Actualiza a Pro para agregar más de 3 miembros" — directo, sin ocultar el
  límite ni disfrazarlo de invitación.
- Sin emojis como iconografía. Bruma usa SVG reales para cada estado y acción:
  un emoji es una decoración prestada, un ícono vectorial es parte del sistema
  y se puede animar, recolorear y alinear con precisión — que es exactamente lo
  que un producto que se toma en serio la claridad necesita.

## El material: vidrio esmerilado, no vidrio de moda

El sistema usa paneles translúcidos — glassmorphism — pero no porque esté de
moda. Es la única decisión de material coherente con el nombre: **una
superficie que deja pasar la luz pero no del todo, hasta que se enfoca**.

La regla que ordena la interfaz: **un panel en reposo tiene blur y un borde
suave, casi disuelto en el fondo — es niebla**. Cuando se activa (hover, foco,
un panel que pasa a primer plano) **el blur baja y el borde se afila** — se
despeja, literalmente, al interactuar con él. No es una animación decorativa
suelta: es la metáfora entera hecha interacción.

Los formularios y botones de acción **no llevan blur** — son las cosas que ya
están claras, lo que el usuario vino a hacer. El blur es para lo que rodea la
tarea (tarjetas de contexto, el fondo del dashboard), nunca para la tarea
misma.

## Dos materiales, no un tema con la luz apagada

- **Claro — niebla de mañana.** Gris azulado muy pálido, casi blanco pero frío,
  como el cielo antes de que salga el sol. Tinta en azul-pizarra oscuro. Es el
  modo por defecto: el trabajo async pasa de día, entre reuniones, con luz de
  oficina o de sala.
- **Oscuro — niebla de noche.** Azul casi negro, no gris neutro — el mismo
  tinte que el claro, solo que del otro lado de la rueda de luminancia. **No se
  deriva invirtiendo el claro**: gris apagado sobre negro puro se ve a
  televisor viejo, no a niebla.

## El acento: ámbar que corta la niebla

Un único color de acción, cálido, casi lo único cálido en toda la interfaz.
Es el sol que se empieza a ver a través de la niebla — por eso el acento es
ámbar y no el azul/teal que ya domina el fondo: si el acento fuera del mismo
tono que el fondo, dejaría de leerse como *lo que hay que mirar*.

Los estados (bloqueado, en riesgo, resuelto) usan su propia terna
rojo/ámbar-distinto/verde, elegida a suficiente distancia de hue del acento de
marca para que un botón nunca se confunda con una alerta. Ver `TOKENS.md`.

## Lo que esta marca no es

- **No es un juguete.** Redondeado y translúcido no es lo mismo que playful —
  la tipografía va en pesos serios y los datos (fechas, conteos) son
  tabulares.
- **No es un dashboard de vanidad.** No hay métricas que existen solo para
  llenar espacio. Si un número no cambia una decisión, no está en el panel
  principal — vive en `/dashboard/metricas`, aparte, para quien lo busca.
- **No es otra red social de trabajo.** Sin feed, sin reacciones, sin "likes"
  a un standup. Bruma no compite por atención, la libera.
