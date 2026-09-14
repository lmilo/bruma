<script setup lang="ts">
definePageMeta({ layout: 'default' })

useSeoMeta({
  title: 'El equipo, sin niebla',
  description:
    'Bruma junta el standup async de tu equipo, lo resume por IA y guarda cada decisión en una bitácora buscable — sin otra reunión.',
  ogTitle: 'Bruma — el equipo, sin niebla',
  ogDescription:
    'Standups async, resumen diario por IA y bitácora de decisiones buscable para equipos remotos.',
  ogImage: '/images/hero-niebla.png'
})

const problemas = [
  '47 mensajes en Slack para saber si alguien está trabado.',
  'La decisión se tomó en una llamada que nadie grabó, y nadie recuerda por qué.',
  'Otra reunión de treinta minutos para decir lo que cabía en un párrafo.'
]

onMounted(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')
  gsap.registerPlugin(ScrollTrigger)

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((grupo) => {
    const items = grupo.querySelectorAll<HTMLElement>('[data-reveal-item]')
    gsap.fromTo(
      items,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.07,
        scrollTrigger: { trigger: grupo, start: 'top 80%' }
      }
    )
  })
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-visible">
      <div class="relative mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-6 md:grid-cols-[minmax(0,1fr)_420px]">
        <div>
          <p class="dato mb-4 text-xs uppercase tracking-[0.14em] text-acento">
            Standups async · resumen por IA · bitácora de decisiones
          </p>
          <h1 class="font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
            El equipo,<br />sin niebla.
          </h1>
          <p class="mt-6 max-w-md text-lg text-tinta-media">
            Bruma junta lo que hizo cada quien ayer, lo resume en un párrafo, y
            guarda cada decisión para cuando alguien pregunte "¿por qué hicimos
            esto?" dentro de tres meses.
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-4">
            <BotonPrimario to="/registro" variante="acento">Crear cuenta gratis</BotonPrimario>
            <a href="#producto" class="text-sm text-tinta-media hover:text-tinta">Ver cómo funciona ↓</a>
          </div>
        </div>

        <div class="relative h-72 overflow-hidden rounded-[24px] md:h-[420px] md:overflow-visible md:rounded-none">
          <img
            src="/images/hero-niebla.png"
            alt=""
            class="absolute inset-0 h-full w-full rounded-[24px] object-cover md:rounded-[28px]"
          />
          <div class="absolute inset-0 rounded-[24px] md:rounded-[28px]">
            <HeroNiebla />
          </div>
        </div>
      </div>
    </section>

    <!-- El problema -->
    <section class="mx-auto max-w-6xl px-6 py-20" data-reveal>
      <h2 class="font-display text-2xl font-semibold" data-reveal-item>
        El trabajo async no desaparece. Se vuelve niebla.
      </h2>
      <div class="mt-8 grid gap-4 sm:grid-cols-3">
        <PanelNiebla v-for="p in problemas" :key="p" padding="md" data-reveal-item>
          <p class="text-tinta-media">{{ p }}</p>
        </PanelNiebla>
      </div>
    </section>

    <!-- El producto -->
    <section id="producto" class="mx-auto max-w-6xl px-6 py-20">
      <div class="grid items-center gap-8 py-10 md:grid-cols-2" data-reveal>
        <div data-reveal-item>
          <IconStandup class="h-8 w-8 text-acento" />
          <h3 class="mt-4 font-display text-2xl font-semibold">Standup en treinta segundos</h3>
          <p class="mt-3 text-tinta-media">
            Ayer, hoy, y un bloqueo si lo hay. Nada más. Se llena una vez y no
            se repite en una llamada.
          </p>
        </div>
        <PanelNiebla data-reveal-item padding="lg">
          <div class="dato space-y-3 text-sm">
            <p class="text-tinta-tenue">Ayer</p>
            <p class="rounded-md bg-[var(--bg)] px-3 py-2">Cerré el endpoint de facturación</p>
            <p class="text-tinta-tenue">Hoy</p>
            <p class="rounded-md bg-[var(--bg)] px-3 py-2">Reviso el PR de onboarding</p>
            <p class="flex items-center gap-2 text-peligro"><IconBloqueo class="h-4 w-4" /> Esperando acceso a Neon</p>
          </div>
        </PanelNiebla>
      </div>

      <div class="grid items-center gap-8 py-10 md:grid-cols-2" data-reveal>
        <PanelNiebla class="order-2 md:order-1" data-reveal-item padding="lg">
          <p class="text-tinta-tenue text-xs uppercase tracking-wide">Resumen de hoy · Bruma IA</p>
          <p class="mt-3 text-tinta-media">
            El equipo avanzó en facturación y onboarding. Un bloqueo real:
            acceso a Neon pendiente para Camila. Nadie más reportó riesgos.
          </p>
        </PanelNiebla>
        <div class="order-1 md:order-2" data-reveal-item>
          <IconDecision class="h-8 w-8 text-acento" />
          <h3 class="mt-4 font-display text-2xl font-semibold">Un resumen que nadie tuvo que escribir</h3>
          <p class="mt-3 text-tinta-media">
            Bruma lee los standups del día y arma un párrafo ejecutivo: avances,
            riesgos, quién necesita ayuda. Sin dashboard de veinte métricas.
          </p>
        </div>
      </div>

      <div class="grid items-center gap-8 py-10 md:grid-cols-2" data-reveal>
        <div data-reveal-item>
          <IconBuscar class="h-8 w-8 text-acento" />
          <h3 class="mt-4 font-display text-2xl font-semibold">La bitácora que se busca, no se recuerda</h3>
          <p class="mt-3 text-tinta-media">
            Cada decisión queda con su contexto y sus tags. "¿Por qué usamos
            Postgres y no Mongo?" — se busca, no se pregunta en el canal.
          </p>
        </div>
        <PanelNiebla data-reveal-item padding="lg">
          <p class="dato text-xs text-tinta-tenue">arquitectura · base de datos</p>
          <p class="mt-2 font-medium">Postgres sobre Mongo para el core</p>
          <p class="mt-1 text-sm text-tinta-media">
            Necesitamos transacciones reales entre pedidos e inventario;
            Mongo nos habría obligado a simularlas en la aplicación.
          </p>
        </PanelNiebla>
      </div>
    </section>

    <!-- Pricing -->
    <section class="mx-auto max-w-6xl px-6 py-20" data-reveal>
      <h2 class="text-center font-display text-2xl font-semibold" data-reveal-item>Precio simple, límites reales</h2>
      <div class="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
        <PanelNiebla padding="lg" data-reveal-item>
          <p class="font-display text-lg font-semibold">Free</p>
          <p class="mt-1 font-display text-3xl">$0</p>
          <ul class="mt-6 space-y-2 text-sm text-tinta-media">
            <li>Hasta 3 miembros</li>
            <li>Standups y resumen por IA</li>
            <li>Bitácora de decisiones (hasta 20 resultados, sin filtro por tag)</li>
          </ul>
          <BotonPrimario to="/registro" variante="fantasma" class="mt-6 w-full justify-center">Empezar</BotonPrimario>
        </PanelNiebla>
        <PanelNiebla padding="lg" class="border-acento/50" data-reveal-item>
          <p class="font-display text-lg font-semibold text-acento">Pro</p>
          <p class="mt-1 font-display text-3xl">$8 <span class="text-sm font-sans text-tinta-tenue">/ persona / mes</span></p>
          <ul class="mt-6 space-y-2 text-sm text-tinta-media">
            <li>Miembros ilimitados</li>
            <li>Standups y resumen por IA</li>
            <li>Bitácora sin límite, con filtro por tag</li>
          </ul>
          <BotonPrimario to="/registro" variante="acento" class="mt-6 w-full justify-center">Empezar</BotonPrimario>
        </PanelNiebla>
      </div>
    </section>

    <!-- CTA final -->
    <section class="mx-auto max-w-6xl px-6 pb-24 pt-4 text-center">
      <h2 class="font-display text-3xl font-semibold">Empieza en un minuto.</h2>
      <div class="mt-6">
        <BotonPrimario to="/registro" variante="acento">Crear cuenta gratis</BotonPrimario>
      </div>
    </section>
  </div>
</template>
