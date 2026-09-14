<script setup lang="ts">
definePageMeta({ layout: 'default' })
useSeoMeta({ title: 'Crear cuenta', description: 'Crea tu equipo en Bruma en menos de un minuto.' })

const { fetch: refrescarSesion } = useUserSession()
const { notificar } = useToast()
const router = useRouter()

const nombreEquipo = ref('')
const nombre = ref('')
const email = ref('')
const password = ref('')
const cargando = ref(false)
const error = ref('')

async function enviar() {
  cargando.value = true
  error.value = ''
  try {
    await $fetch('/api/auth/register', {
      method: 'POST',
      body: { nombreEquipo: nombreEquipo.value, nombre: nombre.value, email: email.value, password: password.value }
    })
    await refrescarSesion()
    notificar('Cuenta creada. Registra tu primer standup.')
    await router.push('/dashboard')
  } catch (e: any) {
    error.value = e?.data?.message ?? 'No se pudo crear la cuenta'
    notificar(error.value, 'peligro')
  } finally {
    cargando.value = false
  }
}
</script>

<template>
  <section class="mx-auto max-w-sm px-6 py-16">
    <h1 class="font-display text-3xl font-semibold">Crea tu equipo</h1>
    <p class="mt-2 text-tinta-media">Un minuto, y ya puedes escribir el primer standup.</p>

    <form class="mt-8 space-y-4" @submit.prevent="enviar">
      <div>
        <label class="mb-1 block text-sm text-tinta-media" for="nombreEquipo">Nombre del equipo</label>
        <input
          id="nombreEquipo"
          v-model="nombreEquipo"
          type="text"
          required
          minlength="2"
          class="w-full rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2.5 outline-none focus:border-acento"
        />
      </div>
      <div>
        <label class="mb-1 block text-sm text-tinta-media" for="nombre">Tu nombre</label>
        <input
          id="nombre"
          v-model="nombre"
          type="text"
          required
          minlength="2"
          class="w-full rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2.5 outline-none focus:border-acento"
        />
      </div>
      <div>
        <label class="mb-1 block text-sm text-tinta-media" for="email">Correo</label>
        <input
          id="email"
          v-model="email"
          type="email"
          required
          class="w-full rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2.5 outline-none focus:border-acento"
        />
      </div>
      <div>
        <label class="mb-1 block text-sm text-tinta-media" for="password">Contraseña</label>
        <input
          id="password"
          v-model="password"
          type="password"
          required
          minlength="8"
          class="w-full rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2.5 outline-none focus:border-acento"
        />
        <p class="mt-1 text-xs text-tinta-tenue">Mínimo 8 caracteres.</p>
      </div>
      <p v-if="error" class="text-sm text-peligro">{{ error }}</p>
      <BotonPrimario tipo="submit" variante="acento" class="w-full justify-center" :deshabilitado="cargando">
        {{ cargando ? 'Creando…' : 'Crear cuenta gratis' }}
      </BotonPrimario>
    </form>

    <p class="mt-6 text-sm text-tinta-media">
      ¿Ya tienes cuenta? <NuxtLink to="/login" class="text-acento">Inicia sesión</NuxtLink>
    </p>
  </section>
</template>
