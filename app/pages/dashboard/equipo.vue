<script setup lang="ts">
definePageMeta({ layout: 'dashboard', middleware: ['auth'] })
useSeoMeta({ title: 'Equipo', description: 'Miembros del equipo y plan actual.' })

type Miembro = { id: number; nombre: string; email: string; rol: 'admin' | 'miembro'; activo: boolean }

const { user, fetch: refrescarSesion } = useUserSession()
const { notificar } = useToast()
const esAdmin = computed(() => user.value?.rol === 'admin')

const { data: miembros, refresh } = await useFetch<Miembro[]>('/api/team/members')

const invitando = ref(false)
const nombre = ref('')
const email = ref('')
const password = ref('')
const errorInvitar = ref('')

async function invitar() {
  errorInvitar.value = ''
  try {
    await $fetch('/api/team/members', { method: 'POST', body: { nombre: nombre.value, email: email.value, password: password.value } })
    notificar('Miembro agregado')
    invitando.value = false
    nombre.value = ''
    email.value = ''
    password.value = ''
    await refresh()
  } catch (e: any) {
    errorInvitar.value = e?.data?.message ?? 'No se pudo agregar el miembro'
  }
}

const cambiandoPlan = ref(false)
async function cambiarPlan(nuevo: 'free' | 'pro') {
  cambiandoPlan.value = true
  try {
    await $fetch('/api/team/plan', { method: 'PATCH', body: { plan: nuevo } })
    await refrescarSesion()
    notificar(nuevo === 'pro' ? 'Plan actualizado a Pro (simulado, sin cobro real)' : 'Plan actualizado a Free')
  } catch {
    notificar('No se pudo cambiar el plan', 'peligro')
  } finally {
    cambiandoPlan.value = false
  }
}
</script>

<template>
  <div>
    <h1 class="font-display text-2xl font-semibold">Equipo</h1>

    <div class="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
      <PanelNiebla padding="md">
        <div class="flex items-center justify-between">
          <p class="text-sm font-medium text-tinta-media">Miembros ({{ miembros?.length ?? 0 }})</p>
          <button v-if="esAdmin" class="text-xs text-acento hover:underline" @click="invitando = !invitando">
            {{ invitando ? 'Cancelar' : '+ Agregar miembro' }}
          </button>
        </div>

        <form v-if="invitando" class="mt-4 grid gap-2 sm:grid-cols-3" @submit.prevent="invitar">
          <input v-model="nombre" required placeholder="Nombre" class="rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2 text-sm outline-none focus:border-acento" />
          <input v-model="email" required type="email" placeholder="Correo" class="rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2 text-sm outline-none focus:border-acento" />
          <input v-model="password" required minlength="8" type="text" placeholder="Contraseña temporal" class="rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2 text-sm outline-none focus:border-acento" />
          <BotonPrimario tipo="submit" variante="acento" class="sm:col-span-3">Agregar</BotonPrimario>
          <p v-if="errorInvitar" class="text-sm text-peligro sm:col-span-3">{{ errorInvitar }}</p>
        </form>

        <ul class="mt-4 divide-y divide-[var(--vidrio-borde)]">
          <li v-for="m in miembros" :key="m.id" class="flex items-center justify-between py-3 text-sm">
            <div>
              <p class="font-medium">{{ m.nombre }}</p>
              <p class="text-tinta-tenue">{{ m.email }}</p>
            </div>
            <span class="dato rounded-full bg-[var(--bg)] px-2.5 py-0.5 text-xs text-tinta-media">{{ m.rol }}</span>
          </li>
        </ul>
      </PanelNiebla>

      <PanelNiebla padding="md">
        <div class="flex items-center gap-2">
          <IconPlan class="h-5 w-5 text-acento" />
          <p class="font-medium">Plan {{ user?.plan === 'pro' ? 'Pro' : 'Free' }}</p>
        </div>
        <p class="mt-2 text-sm text-tinta-media">
          {{ user?.plan === 'pro' ? 'Miembros ilimitados y bitácora sin límite.' : 'Hasta 3 miembros y bitácora limitada a 20 resultados.' }}
        </p>
        <p class="mt-3 text-xs text-tinta-tenue">
          El cambio de plan es real en la cuenta, pero sin cobro: no hay pasarela de pago conectada todavía.
        </p>
        <BotonPrimario
          v-if="esAdmin"
          class="mt-4 w-full justify-center"
          :variante="user?.plan === 'pro' ? 'fantasma' : 'acento'"
          :deshabilitado="cambiandoPlan"
          @click="cambiarPlan(user?.plan === 'pro' ? 'free' : 'pro')"
        >
          {{ user?.plan === 'pro' ? 'Volver a Free' : 'Actualizar a Pro' }}
        </BotonPrimario>
      </PanelNiebla>
    </div>
  </div>
</template>
