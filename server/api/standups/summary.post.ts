import { and, eq } from 'drizzle-orm'
import { requireActor } from '../../utils/guards'
import { aplicarLimite } from '../../utils/limite'
import { resumenRespaldo, resumirEstandups } from '../../utils/llm'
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

  // Solo cuenta lo que llega a la IA: el resumen cacheado de arriba es gratis.
  // Ritmo por IP y tope global diario (basta para una instancia; con varias,
  // moverlo a Redis).
  aplicarLimite(event, { ventanaMs: 10 * 60_000, maxPorIp: 5, maxGlobalDia: 300 })

  let resumen: string
  try {
    resumen = await resumirEstandups(entradas)
  } catch {
    // Respaldo sin IA; no se guarda para que el siguiente intento vuelva a probar.
    return { teamId: actor.teamId, fecha: hoy, resumen: resumenRespaldo(entradas), respaldo: true }
  }

  const [guardado] = await db
    .insert(standupSummaries)
    .values({ teamId: actor.teamId, fecha: hoy, resumen })
    .returning()

  return guardado
})
