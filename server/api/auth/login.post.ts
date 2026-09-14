import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { useDb } from '../../db/client'
import { teams, users } from '../../db/schema'

const esquema = z.object({
  email: z.email('Correo invalido'),
  password: z.string().min(1, 'La contrasena es obligatoria')
})

export default defineEventHandler(async (event) => {
  const { email, password } = await readValidatedBody(event, esquema.parse)
  const db = useDb()

  const [fila] = await db
    .select({ usuario: users, team: teams })
    .from(users)
    .innerJoin(teams, eq(users.teamId, teams.id))
    .where(eq(users.email, email.toLowerCase().trim()))
    .limit(1)

  const credencialesInvalidas = () =>
    createError({ statusCode: 401, message: 'Correo o contrasena incorrectos' })

  if (!fila || !fila.usuario.activo) throw credencialesInvalidas()
  if (!(await bcrypt.compare(password, fila.usuario.passwordHash))) throw credencialesInvalidas()

  await setUserSession(event, {
    user: {
      id: fila.usuario.id,
      nombre: fila.usuario.nombre,
      email: fila.usuario.email,
      teamId: fila.team.id,
      teamNombre: fila.team.nombre,
      rol: fila.usuario.rol,
      plan: fila.team.plan,
      versionSesion: fila.usuario.versionSesion
    }
  })

  return { ok: true }
})
