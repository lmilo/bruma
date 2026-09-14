import type { H3Event } from 'h3'

export interface Actor {
  id: number
  teamId: number
  rol: 'admin' | 'miembro'
  nombre: string
  email: string
  plan: 'free' | 'pro'
}

/** Actor autenticado o 401 */
export async function requireActor(event: H3Event): Promise<Actor> {
  const { user } = await requireUserSession(event)
  return { id: user.id, teamId: user.teamId, rol: user.rol, nombre: user.nombre, email: user.email, plan: user.plan }
}

/** Actor autenticado con rol admin, o 403 */
export async function requireAdmin(event: H3Event): Promise<Actor> {
  const actor = await requireActor(event)
  if (actor.rol !== 'admin') {
    throw createError({ statusCode: 403, message: 'Accion reservada al admin del equipo' })
  }
  return actor
}

export function noEncontrado(recurso = 'Recurso'): never {
  throw createError({ statusCode: 404, message: `${recurso} no encontrado` })
}
