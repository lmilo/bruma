import { and, count, eq, gte, sql } from 'drizzle-orm'
import { requireActor } from '../../utils/guards'
import { useDb } from '../../db/client'
import { standups, teams, users } from '../../db/schema'

function inicioDeSemana(): string {
  const hoy = new Date()
  const diaIso = hoy.getUTCDay() === 0 ? 7 : hoy.getUTCDay() // lunes=1 ... domingo=7
  const lunes = new Date(hoy)
  lunes.setUTCDate(hoy.getUTCDate() - (diaIso - 1))
  return lunes.toISOString().slice(0, 10)
}

export default defineEventHandler(async (event) => {
  const actor = await requireActor(event)
  const db = useDb()

  // Un COUNT sin GROUP BY siempre devuelve exactamente una fila.
  const [{ total: totalMiembros }] = (await db
    .select({ total: count() })
    .from(users)
    .where(and(eq(users.teamId, actor.teamId), eq(users.activo, true)))) as [{ total: number }]

  const participacion = await db
    .select({ fecha: standups.fecha, hicieron: count() })
    .from(standups)
    .where(and(eq(standups.teamId, actor.teamId), gte(standups.fecha, inicioDeSemana())))
    .groupBy(standups.fecha)
    .orderBy(standups.fecha)

  // Tags es un array de postgres: se desanida con unnest para contar por valor.
  const decisionesPorTag = await db.execute(sql`
    select unnest(tags) as tag, count(*)::int as total
    from decisions
    where team_id = ${actor.teamId}
    group by tag
    order by total desc
  `)

  const [team] = await db.select().from(teams).where(eq(teams.id, actor.teamId)).limit(1)

  return {
    totalMiembros,
    plan: team?.plan ?? actor.plan,
    participacion,
    decisionesPorTag: decisionesPorTag
  }
})
