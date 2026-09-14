export default defineNuxtRouteMiddleware(async (to) => {
  const { loggedIn, fetch: refrescarSesion } = useUserSession()

  if (import.meta.server && !loggedIn.value) {
    // La sesion puede no estar hidratada todavia en el primer request SSR.
    await refrescarSesion()
  }

  if (!loggedIn.value) {
    return navigateTo({ path: '/login', query: { redirigir: to.fullPath } })
  }
})
