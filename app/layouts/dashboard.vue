<script setup lang="ts">
const { user, clear } = useUserSession()
const abierta = ref(false)
const ruta = useRoute()
const router = useRouter()

const enlaces = [
  { a: '/dashboard', texto: 'Hoy', icono: 'IconStandup' },
  { a: '/dashboard/decisiones', texto: 'Decisiones', icono: 'IconDecision' },
  { a: '/dashboard/metricas', texto: 'Métricas', icono: 'IconPlan' },
  { a: '/dashboard/equipo', texto: 'Equipo', icono: 'IconEquipo' }
]

async function salir() {
  await clear()
  await router.push('/login')
}
</script>

<template>
  <div class="min-h-screen bg-bg text-tinta lg:flex">
    <!-- Barra superior solo en movil: la sidebar no es un panel de vidrio, es
         superficie solida y siempre nitida — es navegacion, no contexto. -->
    <div class="flex items-center justify-between border-b border-[var(--vidrio-borde)] bg-bg-elevado px-4 py-3 lg:hidden">
      <NuxtLink to="/dashboard" class="font-display text-lg font-semibold">Bruma</NuxtLink>
      <button class="rounded-md p-2 text-tinta-media" @click="abierta = !abierta" aria-label="Abrir navegación">
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>
    </div>

    <aside
      class="w-60 shrink-0 border-r border-[var(--vidrio-borde)] bg-bg-elevado px-4 py-6 lg:block"
      :class="abierta ? 'block' : 'hidden'"
    >
      <NuxtLink to="/dashboard" class="mb-8 hidden font-display text-lg font-semibold lg:block">Bruma</NuxtLink>

      <nav class="flex flex-col gap-1">
        <NuxtLink
          v-for="e in enlaces"
          :key="e.a"
          :to="e.a"
          class="flex items-center gap-3 rounded-[10px] px-3 py-2 text-sm transition-colors"
          :class="ruta.path === e.a ? 'bg-acento/15 text-tinta font-medium' : 'text-tinta-media hover:bg-[var(--vidrio-borde)]'"
          @click="abierta = false"
        >
          <component :is="e.icono" class="h-4 w-4 shrink-0" />
          {{ e.texto }}
        </NuxtLink>
      </nav>

      <div class="mt-8 border-t border-[var(--vidrio-borde)] pt-4 text-sm">
        <p class="font-medium">{{ user?.teamNombre }}</p>
        <p class="dato text-xs text-tinta-tenue">{{ user?.nombre }} · {{ user?.plan === 'pro' ? 'Pro' : 'Free' }}</p>
        <button class="mt-3 text-xs text-tinta-tenue hover:text-peligro" @click="salir">Cerrar sesión</button>
      </div>
    </aside>

    <main class="flex-1 px-5 py-8 sm:px-8">
      <div class="mx-auto max-w-5xl">
        <slot />
      </div>
    </main>

    <ToastHost />
  </div>
</template>
