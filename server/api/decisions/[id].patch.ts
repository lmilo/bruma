import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { noEncontrado, requireActor } from '../../utils/guards'
import { useDb } from '../../db/client'
import { decisions } from '../../db/schema'

const esquema = z.object({
  titulo: z.string().min(3).max(200).optional(),
  contexto: z.string().min(1).optional(),
  decision: z.string().min(1).optional(),
  tags: z.array(z.string()).optional()
})

export default defineEventHandler(async (event) => {
  const actor = await requireActor(event)
  const id = Number(getRouterParam(event, 'id'))
  const cambios = await readValidatedBody(event, esquema.parse)
  const db = useDb()

  const [existente] = await db.select().from(decisions).where(eq(decisions.id, id)).limit(1)
  if (!existente || existente.teamId !== actor.teamId) noEncontrado('Decision')
  if (existente.autorId !== actor.id && actor.rol !== 'admin') {
    throw createError({ statusCode: 403, message: 'Solo el autor o un admin puede editar esta decision' })
  }

  const [actualizada] = await db
    .update(decisions)
    .set({ ...cambios, updatedAt: new Date() })
    .where(eq(decisions.id, id))
    .returning()

  return actualizada
})
