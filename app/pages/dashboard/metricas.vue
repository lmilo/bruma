<script setup lang="ts">
definePageMeta({ layout: 'dashboard', middleware: ['auth'] })
useSeoMeta({ title: 'Métricas', description: 'Participación semanal y decisiones por tag.' })

type Stats = {
  totalMiembros: number
  plan: 'free' | 'pro'
  participacion: { fecha: string; hicieron: number }[]
  decisionesPorTag: { tag: string; total: number }[]
}

const { data } = await useFetch<Stats>('/api/dashboard/stats')

const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

const participacionSemana = computed(() => {
  const porFecha = new Map((data.value?.participacion ?? []).map((p) => [p.fecha, p.hicieron]))
  const hoy = new Date()
  const diaIso = hoy.getUTCDay() === 0 ? 7 : hoy.getUTCDay()
  const lunes = new Date(hoy)
  lunes.setUTCDate(hoy.getUTCDate() - (diaIso - 1))

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(lunes)
    d.setUTCDate(lunes.getUTCDate() + i)
    const fecha = d.toISOString().slice(0, 10)
    return { etiqueta: DIAS[i], valor: porFecha.get(fecha) ?? 0 }
  })
})

const totalMiembros = computed(() => Math.max(data.value?.totalMiembros ?? 1, 1))
const maxTags = computed(() => Math.max(...(data.value?.decisionesPorTag ?? [{ total: 1 }]).map((t) => t.total), 1))
</script>

<template>
  <div>
    <h1 class="font-display text-2xl font-semibold">Métricas</h1>
    <p class="mt-1 text-tinta-media">Lo que cambia una decisión, nada de vanidad.</p>

    <div class="mt-8 grid gap-6 lg:grid-cols-2">
      <PanelNiebla padding="lg">
        <h2 class="text-sm font-medium text-tinta-media">Participación de standups esta semana</h2>
        <svg :viewBox="`0 0 280 140`" class="mt-4 w-full" role="img" aria-labelledby="titulo-participacion">
          <title id="titulo-participacion">Standups completados por día, de {{ totalMiembros }} miembros posibles</title>
          <line x1="0" y1="110" x2="280" y2="110" stroke="var(--vidrio-borde)" stroke-width="1" />
          <g v-for="(d, i) in participacionSemana" :key="d.etiqueta">
            <rect
              :x="i * 40 + 6"
              :y="110 - (d.valor / totalMiembros) * 90"
              width="20"
              rx="4"
              :height="Math.max((d.valor / totalMiembros) * 90, 2)"
              fill="var(--acento)"
            />
            <text :x="i * 40 + 16" y="107" text-anchor="middle" font-size="10" fill="var(--tinta)" v-if="d.valor > 0">
              {{ d.valor }}
            </text>
            <text :x="i * 40 + 16" y="126" text-anchor="middle" font-size="10" fill="var(--tinta-tenue)">{{ d.etiqueta }}</text>
          </g>
        </svg>
        <table class="sr-only">
          <caption>Standups completados por día</caption>
          <tbody>
            <tr v-for="d in participacionSemana" :key="d.etiqueta"><th scope="row">{{ d.etiqueta }}</th><td>{{ d.valor }} de {{ totalMiembros }}</td></tr>
          </tbody>
        </table>
      </PanelNiebla>

      <PanelNiebla padding="lg">
        <h2 class="text-sm font-medium text-tinta-media">Decisiones por tag</h2>
        <div class="mt-4 space-y-3">
          <div v-for="t in data?.decisionesPorTag" :key="t.tag" class="flex items-center gap-3 text-sm">
            <span class="dato w-28 shrink-0 truncate text-tinta-media">{{ t.tag }}</span>
            <div class="h-3 flex-1 overflow-hidden rounded-full bg-[var(--bg)]">
              <div class="h-full rounded-full bg-acento" :style="{ width: `${(t.total / maxTags) * 100}%` }" />
            </div>
            <span class="dato w-6 text-right">{{ t.total }}</span>
          </div>
          <p v-if="!data?.decisionesPorTag?.length" class="text-sm text-tinta-tenue">Todavía no hay decisiones con tags.</p>
        </div>
      </PanelNiebla>
    </div>
  </div>
</template>
