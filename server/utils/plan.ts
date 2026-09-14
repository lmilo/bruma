/**
 * Reglas de gating del plan free, en funciones puras y testeables aparte de
 * los endpoints (que solo las invocan).
 */

const LIMITE_MIEMBROS_FREE = 3
const LIMITE_RESULTADOS_FREE = 20

export function puedeAgregarMiembro(plan: 'free' | 'pro', miembrosActuales: number): boolean {
  if (plan === 'pro') return true
  return miembrosActuales < LIMITE_MIEMBROS_FREE
}

/**
 * En free se ignora el filtro por tag y se recorta a 20 resultados; en pro no
 * hay limite. Se aisla en una funcion pura para no repetir la regla en cada
 * lugar que liste decisiones ni depender de la base para probarla.
 */
export function aplicarLimiteFree(
  plan: 'free' | 'pro',
  opciones: { tag?: string }
): { tag: string | undefined; limit: number | undefined } {
  if (plan === 'pro') return { tag: opciones.tag, limit: undefined }
  return { tag: undefined, limit: LIMITE_RESULTADOS_FREE }
}

export { LIMITE_MIEMBROS_FREE, LIMITE_RESULTADOS_FREE }
