/**
 * Forma de la sesion de nuxt-auth-utils.
 *
 * Sin esta ampliacion, `user` es un objeto vacio y cualquier `user.nombre` es un
 * error de tipos. Vive en la raiz porque la usan las dos mitades: las paginas
 * del dashboard y las guardas del servidor.
 */
declare module '#auth-utils' {
  interface User {
    id: number
    nombre: string
    email: string
    teamId: number
    teamNombre: string
    rol: 'admin' | 'miembro'
    plan: 'free' | 'pro'
    /** Generacion de la sesion: sube con cada cambio de contrasena. */
    versionSesion: number
  }
}

export {}
