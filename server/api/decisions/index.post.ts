import { z } from 'zod'
import { requireActor } from '../../utils/guards'
import { useDb } from '../../db/client'
import { decisions } from '../../db/schema'

const esquema = z.object({
  titulo: z.string().min(3).max(200),
  contexto: z.string().min(1),
  decision: z.string().min(1),
  tags: z.array(z.string()).default([])
})

export default defineEventHandler(async (event) => {
  const actor = await requireActor(event)
  const datos = await readValidatedBody(event, esquema.parse)

  const [decision] = await useDb()
    .insert(decisions)
    .values({ teamId: actor.teamId, autorId: actor.id, ...datos })
    .returning()

  return decision
})
