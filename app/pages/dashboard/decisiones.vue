<script setup lang="ts">
definePageMeta({ layout: 'dashboard', middleware: ['auth'] })
useSeoMeta({ title: 'Decisiones', description: 'La bitácora de decisiones del equipo, buscable.' })

type Decision = {
  id: number
  titulo: string
  contexto: string
  decision: string
  tags: string[]
  fecha: string
}

const { user } = useUserSession()
const { notificar } = useToast()
const esFree = computed(() => user.value?.plan !== 'pro')

const q = ref('')
const tag = ref('')

const { data: decisiones, refresh } = await useFetch<Decision[]>('/api/decisions', {
  query: computed(() => ({ q: q.value || undefined, tag: !esFree.value && tag.value ? tag.value : undefined }))
})

const creando = ref(false)
const editandoId = ref<number | null>(null)
const form = reactive({ titulo: '', contexto: '', decision: '', tags: '' })

function resetForm() {
  form.titulo = ''
  form.contexto = ''
  form.decision = ''
  form.tags = ''
}

function abrirEdicion(d: Decision) {
  editandoId.value = d.id
  creando.value = false
  form.titulo = d.titulo
  form.contexto = d.contexto
  form.decision = d.decision
  form.tags = d.tags.join(', ')
}

async function guardar() {
  const cuerpo = {
    titulo: form.titulo,
    contexto: form.contexto,
    decision: form.decision,
    tags: form.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
  }
  try {
    if (editandoId.value) {
      await $fetch(`/api/decisions/${editandoId.value}`, { method: 'PATCH', body: cuerpo })
      notificar('Decisión actualizada')
    } else {
      await $fetch('/api/decisions', { method: 'POST', body: cuerpo })
      notificar('Decisión registrada')
    }
    creando.value = false
    editandoId.value = null
    resetForm()
    await refresh()
  } catch {
    notificar('No se pudo guardar la decisión', 'peligro')
  }
}

async function borrar(id: number) {
  if (!confirm('¿Borrar esta decisión? No se puede deshacer.')) return
  try {
    await $fetch(`/api/decisions/${id}`, { method: 'DELETE' })
    notificar('Decisión borrada')
    await refresh()
  } catch {
    notificar('No se pudo borrar', 'peligro')
  }
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between">
      <h1 class="font-display text-2xl font-semibold">Decisiones</h1>
      <BotonPrimario variante="acento" @click="creando = !creando; editandoId = null; resetForm()">
        {{ creando ? 'Cancelar' : 'Nueva decisión' }}
      </BotonPrimario>
    </div>

    <div class="mt-6 flex flex-wrap items-center gap-3">
      <div class="relative">
        <IconBuscar class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tinta-tenue" />
        <input
          v-model="q"
          type="text"
          placeholder="Buscar decisiones…"
          class="w-64 rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado py-2 pl-9 pr-3 text-sm outline-none focus:border-acento"
        />
      </div>
      <div class="group relative">
        <input
          v-model="tag"
          type="text"
          :disabled="esFree"
          placeholder="Filtrar por tag"
          class="w-40 rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2 text-sm outline-none focus:border-acento disabled:cursor-not-allowed disabled:opacity-50"
        />
        <span
          v-if="esFree"
          class="pointer-events-none absolute -bottom-6 left-0 whitespace-nowrap text-xs text-tinta-tenue opacity-0 transition-opacity group-hover:opacity-100"
        >
          Disponible en Pro
        </span>
      </div>
      <p v-if="esFree" class="dato text-xs text-tinta-tenue">Free: hasta 20 resultados</p>
    </div>

    <PanelNiebla v-if="creando || editandoId" padding="md" class="mt-6">
      <form class="grid gap-3 sm:grid-cols-2" @submit.prevent="guardar">
        <input v-model="form.titulo" required placeholder="Título" class="rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2 text-sm outline-none focus:border-acento sm:col-span-2" />
        <textarea v-model="form.contexto" required placeholder="Contexto" rows="2" class="rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2 text-sm outline-none focus:border-acento sm:col-span-2" />
        <textarea v-model="form.decision" required placeholder="La decisión" rows="2" class="rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2 text-sm outline-none focus:border-acento sm:col-span-2" />
        <input v-model="form.tags" placeholder="Tags separados por coma" class="rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2 text-sm outline-none focus:border-acento sm:col-span-2" />
        <BotonPrimario tipo="submit" variante="acento" class="sm:col-span-2">{{ editandoId ? 'Guardar cambios' : 'Registrar decisión' }}</BotonPrimario>
      </form>
    </PanelNiebla>

    <div class="mt-6 space-y-3">
      <PanelNiebla v-for="d in decisiones" :key="d.id" padding="md">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="font-medium">{{ d.titulo }}</p>
            <p class="mt-1 text-sm text-tinta-media">{{ d.decision }}</p>
            <div class="mt-2 flex flex-wrap gap-1.5">
              <span v-for="t in d.tags" :key="t" class="dato rounded-full bg-acento/15 px-2.5 py-0.5 text-xs text-acento-fuerte">{{ t }}</span>
            </div>
          </div>
          <div class="flex shrink-0 gap-3 text-xs text-tinta-tenue">
            <button class="hover:text-tinta" @click="abrirEdicion(d)">Editar</button>
            <button class="hover:text-peligro" @click="borrar(d.id)">Borrar</button>
          </div>
        </div>
      </PanelNiebla>
      <p v-if="!decisiones?.length" class="text-sm text-tinta-tenue">Todavía no hay decisiones registradas.</p>
    </div>
  </div>
</template>
