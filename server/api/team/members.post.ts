import bcrypt from 'bcryptjs'
import { count, eq } from 'drizzle-orm'
import { z } from 'zod'
import { requireAdmin } from '../../utils/guards'
import { puedeAgregarMiembro } from '../../utils/plan'
import { useDb } from '../../db/client'
import { teams, users } from '../../db/schema'

const esquema = z.object({
  nombre: z.string().min(2),
  email: z.email(),
  password: z.string().min(8)
})

export default defineEventHandler(async (event) => {
  const actor = await requireAdmin(event)
  const { nombre, email, password } = await readValidatedBody(event, esquema.parse)
  const db = useDb()

  // El plan se consulta en base de datos, no desde `actor.plan` (la sesion):
  // la sesion se copia al hacer login y queda vieja si el team hizo upgrade
  // despues sin volver a iniciar sesion.
  const [team] = await db.select({ plan: teams.plan }).from(teams).where(eq(teams.id, actor.teamId)).limit(1)
  // Un COUNT sin GROUP BY siempre devuelve exactamente una fila.
  const [{ total }] = (await db
    .select({ total: count() })
    .from(users)
    .where(eq(users.teamId, actor.teamId))) as [{ total: number }]
  if (!puedeAgregarMiembro(team!.plan, total)) {
    throw createError({ statusCode: 402, message: 'Actualiza a Pro para agregar mas de 3 miembros' })
  }

  const passwordHash = await bcrypt.hash(password, 12)
  const [miembro] = await db
    .insert(users)
    .values({ teamId: actor.teamId, nombre, email: email.toLowerCase().trim(), passwordHash, rol: 'miembro' })
    .returning({ id: users.id, nombre: users.nombre, email: users.email, rol: users.rol })

  return miembro
})
