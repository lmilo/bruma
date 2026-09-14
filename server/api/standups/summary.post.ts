import { and, eq } from 'drizzle-orm'
import { requireActor } from '../../utils/guards'
import { resumirEstandups } from '../../utils/llm'
import { useDb } from '../../db/client'
import { standupSummaries, standups, users } from '../../db/schema'

export default defineEventHandler(async (event) => {
  const actor = await requireActor(event)
  const db = useDb()
  const hoy = new Date().toISOString().slice(0, 10)

  const [cacheado] = await db
    .select()
    .from(standupSummaries)
    .where(and(eq(standupSummaries.teamId, actor.teamId), eq(standupSummaries.fecha, hoy)))
    .limit(1)
  if (cacheado) return cacheado

  const entradas = await db
    .select({ nombre: users.nombre, ayer: standups.ayer, hoy: standups.hoy, bloqueos: standups.bloqueos })
    .from(standups)
    .innerJoin(users, eq(standups.userId, users.id))
    .where(and(eq(standups.teamId, actor.teamId), eq(standups.fecha, hoy)))

  const resumen = await resumirEstandups(entradas)

  const [guardado] = await db
    .insert(standupSummaries)
    .values({ teamId: actor.teamId, fecha: hoy, resumen })
    .returning()

  return guardado
})
