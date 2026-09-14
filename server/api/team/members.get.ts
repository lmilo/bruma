import { asc, eq } from 'drizzle-orm'
import { requireActor } from '../../utils/guards'
import { useDb } from '../../db/client'
import { users } from '../../db/schema'

export default defineEventHandler(async (event) => {
  const actor = await requireActor(event)
  return useDb()
    .select({ id: users.id, nombre: users.nombre, email: users.email, rol: users.rol, activo: users.activo })
    .from(users)
    .where(eq(users.teamId, actor.teamId))
    .orderBy(asc(users.nombre))
})
