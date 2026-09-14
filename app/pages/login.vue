<script setup lang="ts">
definePageMeta({ layout: 'default' })
useSeoMeta({ title: 'Iniciar sesión', description: 'Entra a tu equipo en Bruma.' })

const { fetch: refrescarSesion } = useUserSession()
const { notificar } = useToast()
const ruta = useRoute()
const router = useRouter()

const email = ref('')
const password = ref('')
const cargando = ref(false)
const error = ref('')

async function enviar() {
  cargando.value = true
  error.value = ''
  try {
    await $fetch('/api/auth/login', { method: 'POST', body: { email: email.value, password: password.value } })
    await refrescarSesion()
    const destino = typeof ruta.query.redirigir === 'string' ? ruta.query.redirigir : '/dashboard'
    await router.push(destino)
  } catch (e: any) {
    error.value = e?.data?.message ?? 'No se pudo iniciar sesión'
    notificar(error.value, 'peligro')
  } finally {
    cargando.value = false
  }
}
</script>

<template>
  <section class="mx-auto max-w-sm px-6 py-16">
    <h1 class="font-display text-3xl font-semibold">Bienvenido de vuelta</h1>
    <p class="mt-2 text-tinta-media">Entra a tu equipo.</p>

    <form class="mt-8 space-y-4" @submit.prevent="enviar">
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
          class="w-full rounded-[10px] border border-[var(--vidrio-borde)] bg-bg-elevado px-3 py-2.5 outline-none focus:border-acento"
        />
      </div>
      <p v-if="error" class="text-sm text-peligro">{{ error }}</p>
      <BotonPrimario tipo="submit" variante="acento" class="w-full justify-center" :deshabilitado="cargando">
        {{ cargando ? 'Entrando…' : 'Entrar' }}
      </BotonPrimario>
    </form>

    <p class="mt-6 text-sm text-tinta-media">
      ¿No tienes cuenta? <NuxtLink to="/registro" class="text-acento">Crea una</NuxtLink>
    </p>
  </section>
</template>
