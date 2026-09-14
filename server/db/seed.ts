import bcrypt from 'bcryptjs'
import { closeDb, useDb } from './client'
import { decisions, standups, teams, users } from './schema'

function diasHabilesAtras(n: number): string {
  const d = new Date()
  let restantes = n
  while (restantes > 0) {
    d.setUTCDate(d.getUTCDate() - 1)
    if (d.getUTCDay() !== 0 && d.getUTCDay() !== 6) restantes--
  }
  return d.toISOString().slice(0, 10)
}

async function main() {
  const db = useDb()
  const email = process.env.SEMILLA_EMAIL ?? 'demo@example.com'
  const clave = process.env.SEMILLA_CLAVE ?? 'cambiame'

  // Los `!`: acabamos de insertar cada fila, INSERT...RETURNING siempre la
  // trae - drizzle tipa `.returning()` como array llano y no lo sabe.
  const [team] = await db
    .insert(teams)
    .values({ nombre: 'Bruma Demo', slug: 'bruma-demo', plan: 'free' })
    .returning()

  const passwordHash = await bcrypt.hash(clave, 12)
  const [admin] = await db
    .insert(users)
    .values({ teamId: team!.id, nombre: 'Camila (admin)', email, passwordHash, rol: 'admin' })
    .returning()

  const [miembro1] = await db
    .insert(users)
    .values({ teamId: team!.id, nombre: 'Julián', email: 'julian@example.com', passwordHash, rol: 'miembro' })
    .returning()

  const [miembro2] = await db
    .insert(users)
    .values({ teamId: team!.id, nombre: 'Sara', email: 'sara@example.com', passwordHash, rol: 'miembro' })
    .returning()

  const equipo = [admin!, miembro1!, miembro2!]
  const bitacoraDeAvances: Record<number, [string, string, string | null][]> = {
    [admin!.id]: [
      ['Definí el alcance del MVP con el equipo', 'Reviso la propuesta de arquitectura', null],
      ['Revisé la propuesta de arquitectura', 'Apruebo el esquema de datos', null],
      ['Aprobé el esquema de datos', 'Reviso el flujo de onboarding', null],
      ['Revisé el flujo de onboarding', 'Preparo la demo para el viernes', 'Necesito feedback de diseño'],
      ['Preparé la demo', 'Ajusto el pricing con lo que salió en la demo', null]
    ],
    [miembro1!.id]: [
      ['Armé el esquema de la base de datos', 'Escribo las migraciones', null],
      ['Escribí las migraciones', 'Conecto el resumen por IA', 'Bloqueado esperando la API key'],
      ['Conecté el resumen por IA', 'Reviso la bitácora de decisiones', null],
      ['Revisé la bitácora de decisiones', 'Reviso el dashboard', null],
      ['Revisé el dashboard', 'Preparo el deploy a Render', null]
    ],
    [miembro2!.id]: [
      ['Diseñé el flujo de standups', 'Prototipo el hero de la landing', null],
      ['Prototipé el hero de la landing', 'Ajusto la paleta de marca', null],
      ['Ajusté la paleta de marca', 'Escribo el copy de pricing', 'Falta definir el tono con marketing'],
      ['Escribí el copy de pricing', 'Grabo el video demo', null],
      ['Grabé el video demo', 'Reviso accesibilidad de la landing', null]
    ]
  }

  const teamId = team!.id
  const adminId = admin!.id
  const miembro1Id = miembro1!.id
  const miembro2Id = miembro2!.id

  for (let diaIdx = 4; diaIdx >= 0; diaIdx--) {
    const fecha = diasHabilesAtras(diaIdx)
    for (const persona of equipo) {
      const entrada = bitacoraDeAvances[persona.id]![4 - diaIdx]!
      await db.insert(standups).values({
        teamId,
        userId: persona.id,
        fecha,
        ayer: entrada[0],
        hoy: entrada[1],
        bloqueos: entrada[2]
      })
    }
  }

  await db.insert(decisions).values([
    {
      teamId,
      autorId: adminId,
      titulo: 'Usar Nuxt monolito en vez de backend separado',
      contexto: 'Evaluamos FastAPI+Nuxt vs un monolito Nuxt con Nitro para el MVP.',
      decision: 'Monolito Nuxt: menos piezas que desplegar para un equipo de 3.',
      tags: ['arquitectura', 'backend']
    },
    {
      teamId,
      autorId: miembro1Id,
      titulo: 'Cachear el resumen IA por día',
      contexto: 'Cada vista del dashboard llamaba la API de nuevo, encareciendo el uso.',
      decision: 'Guardar el resumen en standup_summaries, una fila por team y fecha.',
      tags: ['arquitectura', 'costos']
    },
    {
      teamId,
      autorId: adminId,
      titulo: 'Límite de 3 miembros en plan free',
      contexto: 'Necesitábamos una palanca de upgrade simple para el MVP.',
      decision: 'Free tope en 3 miembros; Pro sin límite. Sin Stripe real todavía.',
      tags: ['producto', 'pricing']
    },
    {
      teamId,
      autorId: miembro2Id,
      titulo: 'Tono de marca: profesional pero cercano',
      contexto: 'El copy inicial sonaba muy corporativo para un equipo remoto chico.',
      decision: 'Se tutea, sin jerga de "sinergia" ni "alinear stakeholders".',
      tags: ['producto', 'copy']
    },
    {
      teamId,
      autorId: miembro1Id,
      titulo: 'Búsqueda de decisiones con ILIKE, no full-text search',
      contexto: 'tsvector daría mejor ranking pero es más setup para el MVP.',
      decision: 'ILIKE sobre titulo/decision/contexto por ahora; tsvector queda para después.',
      tags: ['arquitectura', 'backend']
    },
    {
      teamId,
      autorId: adminId,
      titulo: 'Onboarding crea el team, no invita por email',
      contexto: 'Un flujo de invitación por correo real añade un proveedor de mail al MVP.',
      decision: 'El admin crea miembros directamente con una contraseña temporal.',
      tags: ['producto', 'onboarding']
    }
  ])

  console.log(`Seed listo. Login: ${email} / ${clave}`)
  await closeDb()
}

main().catch(async (e) => {
  console.error(e)
  await closeDb()
  process.exit(1)
})
