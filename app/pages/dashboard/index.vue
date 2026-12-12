<script setup lang="ts">
definePageMeta({ layout: 'dashboard', middleware: ['auth'] })
useSeoMeta({ title: 'Hoy', description: 'El standup de hoy y el resumen del equipo.' })

type Standup = { id: number; userId: number; nombre: string; ayer: string; hoy: string; bloqueos: string | null; fecha: string }

const { user } = useUserSession()
const { notificar } = useToast()

const { data: standups, refresh } = await useFetch<Standup[]>('/api/standups')

const propio = computed(() => standups.value?.find((s) => s.userId === user.value?.id))

const ayer = ref('')
const hoy = ref('')
const bloqueos = ref('')
const guardando = ref(false)

watchEffect(() => {
  if (propio.value) {
    ayer.value = propio.value.ayer
    hoy.value = propio.value.hoy
    bloqueos.value = propio.value.bloqueos ?? ''
  }
})

async function guardarStandup() {
  guardando.value = true
  try {
    await $fetch('/api/standups', {
      method: 'POST',
      body: { ayer: ayer.value, hoy: hoy.value, bloqueos: bloqueos.value || null }
    })
    await refresh()
    notificar(propio.value ? 'Standup actualizado' : 'Standup registrado')
  } catch {
    notificar('No se pudo guardar el standup', 'peligro')
  } finally {
    guardando.value = false
  }
}

const resumen = ref<string | null>(null)
const generandoResumen = ref(false)
const errorResumen = ref('')

async function generarResumen() {
  generandoResumen.value = true
  errorResumen.value = ''
  try {
    const r = await $fetch<{ resumen: string }>('/api/standups/summary', { method: 'POST' })
    resumen.value = r.resumen
  } catch (e: any) {
    errorResumen.value = e?.data?.message ?? 'No se pudo generar el resumen (¿falta configurar ANTHROPIC_API_KEY?)'
  } finally {
    generandoResumen.value = false
  }
}
</script>

<template>
  <div>
    <h1 class="font-display text-2xl font-semibold">Hoy</h1>
    <p class="mt-1 text-tinta-media">{{ user?.teamNombre }}</p>

    <div class="mt-8 grid gap-6 lg:grid-cols-2">
      <!-- El formulario es la tarea: sin blur, sin vidrio. -->
      <div>
        <h2 class="mb-3 text-sm font-medium text-tinta-media">Tu standup</h2>
        <form class="space-y-3" @submit.prevent="guardarStandup">
          <div>
            <label class="mb-1 block text-sm text-tinta-media" for="ayer">Ayer</label>
            <textarea
              id="ayer"
              v-model="ayer"
              required
              rows="2"
              class="w-full rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2 text-sm outline-none focus:border-acento"
            />
          </div>
          <div>
            <label class="mb-1 block text-sm text-tinta-media" for="hoy">Hoy</label>
            <textarea
              id="hoy"
              v-model="hoy"
              required
              rows="2"
              class="w-full rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2 text-sm outline-none focus:border-acento"
            />
          </div>
          <div>
            <label class="mb-1 block text-sm text-tinta-media" for="bloqueos">Bloqueo (opcional)</label>
            <input
              id="bloqueos"
              v-model="bloqueos"
              type="text"
              class="w-full rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2 text-sm outline-none focus:border-acento"
            />
          </div>
          <BotonPrimario tipo="submit" variante="acento" :deshabilitado="guardando">
            {{ propio ? 'Actualizar standup' : 'Guardar standup' }}
          </BotonPrimario>
        </form>
      </div>

      <!-- El resumen y la lista del equipo son contexto: van en vidrio. -->
      <div class="space-y-4">
        <PanelNiebla padding="md">
          <div class="flex items-center justify-between">
            <p class="text-sm font-medium">Resumen del equipo</p>
            <button class="text-xs text-acento hover:underline" :disabled="generandoResumen" @click="generarResumen">
              {{ generandoResumen ? 'Generando…' : 'Generar' }}
            </button>
          </div>
          <p v-if="resumen" class="mt-3 whitespace-pre-line text-sm text-tinta-media">{{ resumen }}</p>
          <p v-else-if="errorResumen" class="mt-3 text-sm text-peligro">{{ errorResumen }}</p>
          <p v-else class="mt-3 text-sm text-tinta-tenue">Aún no se ha generado el resumen de hoy.</p>
        </PanelNiebla>

        <PanelNiebla padding="md">
          <p class="mb-3 text-sm font-medium">Standups de hoy ({{ standups?.length ?? 0 }})</p>
          <ul class="space-y-3">
            <li v-for="s in standups" :key="s.id" class="border-t border-[var(--vidrio-borde)] pt-3 first:border-0 first:pt-0">
              <p class="text-sm font-medium">{{ s.nombre }}</p>
              <p class="text-sm text-tinta-media">{{ s.hoy }}</p>
              <p v-if="s.bloqueos" class="mt-1 flex items-center gap-1.5 text-xs text-peligro">
                <IconBloqueo class="h-3.5 w-3.5" /> {{ s.bloqueos }}
              </p>
            </li>
            <li v-if="!standups?.length" class="text-sm text-tinta-tenue">Nadie ha escrito su standup todavía.</li>
          </ul>
        </PanelNiebla>
      </div>
    </div>
  </div>
</template>
