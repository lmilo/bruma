import { and, eq } from 'drizzle-orm'
import { z } from 'zod'
import { requireActor } from '../../utils/guards'
import { useDb } from '../../db/client'
import { standups, users } from '../../db/schema'

const query = z.object({ fecha: z.iso.date().optional() })

export default defineEventHandler(async (event) => {
  const actor = await requireActor(event)
  const { fecha } = await getValidatedQuery(event, query.parse)
  const dia = fecha ?? new Date().toISOString().slice(0, 10)

  return useDb()
    .select({
      id: standups.id,
      userId: standups.userId,
      nombre: users.nombre,
      ayer: standups.ayer,
      hoy: standups.hoy,
      bloqueos: standups.bloqueos,
      fecha: standups.fecha
    })
    .from(standups)
    .innerJoin(users, eq(standups.userId, users.id))
    .where(and(eq(standups.teamId, actor.teamId), eq(standups.fecha, dia)))
})
