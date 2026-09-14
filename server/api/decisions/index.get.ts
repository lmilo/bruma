import { and, arrayContains, desc, eq, ilike, or } from 'drizzle-orm'
import { z } from 'zod'
import { requireActor } from '../../utils/guards'
import { aplicarLimiteFree } from '../../utils/plan'
import { useDb } from '../../db/client'
import { decisions, teams } from '../../db/schema'

const query = z.object({
  q: z.string().optional(),
  tag: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1)
})

export default defineEventHandler(async (event) => {
  const actor = await requireActor(event)
  const { q, tag, page } = await getValidatedQuery(event, query.parse)
  const db = useDb()

  // El plan se consulta en base de datos, no desde `actor.plan` (la sesion):
  // ver la misma nota en server/api/team/members.post.ts.
  const [team] = await db.select({ plan: teams.plan }).from(teams).where(eq(teams.id, actor.teamId)).limit(1)
  const { tag: tagAplicado, limit } = aplicarLimiteFree(team!.plan, { tag })

  const condiciones = [eq(decisions.teamId, actor.teamId)]
  if (q) {
    condiciones.push(
      or(ilike(decisions.titulo, `%${q}%`), ilike(decisions.decision, `%${q}%`), ilike(decisions.contexto, `%${q}%`))!
    )
  }
  if (tagAplicado) condiciones.push(arrayContains(decisions.tags, [tagAplicado]))

  // En free, `limit` es un tope duro de 20 resultados totales, no un tamano de
  // pagina: se ignora `page` para que no se puedan recorrer mas de 20 con
  // paginacion. En pro, sin tope, se pagina de a 20 de verdad.
  const tamanoPagina = limit ?? 20
  const paginaEfectiva = limit ? 1 : page
  return db
    .select()
    .from(decisions)
    .where(and(...condiciones))
    .orderBy(desc(decisions.fecha))
    .limit(tamanoPagina)
    .offset((paginaEfectiva - 1) * tamanoPagina)
})
