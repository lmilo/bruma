import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { useDb } from '../../db/client'
import { teams, users } from '../../db/schema'

const esquema = z.object({
  nombreEquipo: z.string().min(2, 'El nombre del equipo es muy corto'),
  nombre: z.string().min(2, 'El nombre es muy corto'),
  email: z.email('Correo invalido'),
  password: z.string().min(8, 'Minimo 8 caracteres')
})

// ̀-ͯ cubre las marcas diacriticas que deja NFD tras separar tildes.
const DIACRITICOS = /[̀-ͯ]/g

function slugificar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(DIACRITICOS, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export default defineEventHandler(async (event) => {
  const { nombreEquipo, nombre, email, password } = await readValidatedBody(event, esquema.parse)
  const db = useDb()
  const emailNormalizado = email.toLowerCase().trim()

  const [existente] = await db.select().from(users).where(eq(users.email, emailNormalizado)).limit(1)
  if (existente) {
    throw createError({ statusCode: 409, message: 'No se pudo crear la cuenta con esos datos' })
  }

  let slug = slugificar(nombreEquipo)
  const [slugTomado] = await db.select().from(teams).where(eq(teams.slug, slug)).limit(1)
  if (slugTomado) slug = `${slug}-${Math.random().toString(36).slice(2, 6)}`

  // El `!`: acabamos de insertar esta fila, INSERT...RETURNING siempre la trae -
  // drizzle tipa `.returning()` como array llano y no lo sabe.
  const [team] = await db.insert(teams).values({ nombre: nombreEquipo, slug, plan: 'free' }).returning()

  const passwordHash = await bcrypt.hash(password, 12)
  const [usuario] = await db
    .insert(users)
    .values({ teamId: team!.id, nombre, email: emailNormalizado, passwordHash, rol: 'admin' })
    .returning()

  await setUserSession(event, {
    user: {
      id: usuario!.id,
      nombre: usuario!.nombre,
      email: usuario!.email,
      teamId: team!.id,
      teamNombre: team!.nombre,
      rol: usuario!.rol,
      plan: team!.plan,
      versionSesion: usuario!.versionSesion
    }
  })

  return { ok: true }
})
