import { eq } from 'drizzle-orm'
import { noEncontrado, requireActor } from '../../utils/guards'
import { useDb } from '../../db/client'
import { decisions } from '../../db/schema'

export default defineEventHandler(async (event) => {
  const actor = await requireActor(event)
  const id = Number(getRouterParam(event, 'id'))
  const db = useDb()

  const [existente] = await db.select().from(decisions).where(eq(decisions.id, id)).limit(1)
  if (!existente || existente.teamId !== actor.teamId) noEncontrado('Decision')
  if (existente.autorId !== actor.id && actor.rol !== 'admin') {
    throw createError({ statusCode: 403, message: 'Solo el autor o un admin puede borrar esta decision' })
  }

  await db.delete(decisions).where(eq(decisions.id, id))
  return { ok: true }
})
