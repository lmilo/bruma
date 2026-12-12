import { z } from 'zod'
import { requireActor } from '../../utils/guards'
import { useDb } from '../../db/client'
import { standups } from '../../db/schema'

const esquema = z.object({
  ayer: z.string().min(1).max(500),
  hoy: z.string().min(1).max(500),
  bloqueos: z.string().max(500).nullable().optional()
})

export default defineEventHandler(async (event) => {
  const actor = await requireActor(event)
  const { ayer, hoy, bloqueos } = await readValidatedBody(event, esquema.parse)
  const hoyFecha = new Date().toISOString().slice(0, 10)

  const [standup] = await useDb()
    .insert(standups)
    .values({ teamId: actor.teamId, userId: actor.id, fecha: hoyFecha, ayer, hoy, bloqueos: bloqueos ?? null })
    .onConflictDoUpdate({
      target: [standups.userId, standups.fecha],
      set: { ayer, hoy, bloqueos: bloqueos ?? null }
    })
    .returning()

  return standup
})
