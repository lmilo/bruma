import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { requireAdmin } from '../../utils/guards'
import { useDb } from '../../db/client'
import { teams } from '../../db/schema'

const esquema = z.object({ plan: z.enum(['free', 'pro']) })

/**
 * Upgrade/downgrade real del plan del team. No hay Stripe detras todavia: el
 * endpoint es real, el cobro es una simulacion — el frontend lo deja explicito
 * en vez de fingir un checkout que no existe.
 */
export default defineEventHandler(async (event) => {
  const actor = await requireAdmin(event)
  const { plan } = await readValidatedBody(event, esquema.parse)

  const [team] = await useDb().update(teams).set({ plan }).where(eq(teams.id, actor.teamId)).returning()

  // La sesion guarda una copia de `plan` capturada al hacer login: sin esto,
  // quien acaba de actualizar el plan seguiria viendo el gating viejo hasta
  // volver a iniciar sesion. El gating real de otros endpoints igual consulta
  // el team en base de datos, no confia en este campo de la sesion.
  const { user } = await requireUserSession(event)
  await setUserSession(event, { user: { ...user, plan } })

  return team
})
