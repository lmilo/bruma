import Anthropic from '@anthropic-ai/sdk'

let _client: Anthropic | null = null

function client(): Anthropic {
  // process.env directamente (como server/db/client.ts) y no useRuntimeConfig:
  // este modulo se importa tal cual desde los tests unitarios de Vitest, fuera
  // del contexto de Nitro, donde los auto-imports de Nuxt no existen.
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    throw new Error('Falta ANTHROPIC_API_KEY: el resumen por IA no puede generarse')
  }
  if (!_client) _client = new Anthropic({ apiKey, timeout: 15_000, maxRetries: 1 })
  return _client
}

export interface EntradaStandup {
  nombre: string
  ayer: string
  hoy: string
  bloqueos: string | null
}

const SISTEMA = `Eres el copiloto de decisiones de un equipo remoto. Recibes los
standups async del dia (ayer/hoy/bloqueos de cada persona) y devuelves un
resumen ejecutivo corto en español, en tres secciones con bullets:

**Avances** — lo mas relevante que se movio ayer/hoy, agrupado si varias
personas tocaron lo mismo.
**Riesgos y bloqueos** — bloqueos reales, no ruido. Si no hay ninguno, dilo.
**Quien necesita ayuda** — nombres concretos y en que, si aplica.

Maximo 120 palabras en total. Sin preambulo ni cierre, solo las tres secciones.`

/** Tarea de resumen simple: Haiku es suficiente y no requiere thinking extendido. */
export async function resumirEstandups(entradas: EntradaStandup[]): Promise<string> {
  const cuerpo = entradas
    .map((e) => `- ${e.nombre}: ayer hizo "${e.ayer}", hoy hace "${e.hoy}"${e.bloqueos ? `, bloqueo: "${e.bloqueos}"` : ''}`)
    .join('\n')

  // Fuera del try: falta de API key es un error de configuracion, no de la
  // API, y no debe pasar por la clasificacion de errores de abajo.
  const anthropic = client()

  try {
    const respuesta = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 300,
      system: SISTEMA,
      messages: [{ role: 'user', content: cuerpo || 'Nadie registro standup hoy.' }]
    })

    const texto = respuesta.content.find((b) => b.type === 'text')
    if (!texto || texto.type !== 'text') throw new Error('La IA no devolvio texto')
    return texto.text
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) {
      throw createError({ statusCode: 500, message: 'ANTHROPIC_API_KEY invalida' })
    }
    if (e instanceof Anthropic.RateLimitError) {
      throw createError({ statusCode: 503, message: 'Limite de la API de IA alcanzado, intenta en un momento' })
    }
    if (e instanceof Anthropic.APIError) {
      throw createError({ statusCode: 502, message: `Error de la API de IA: ${e.message}` })
    }
    throw e
  }
}

/**
 * Resumen determinista para cuando la IA no responde (caida, tope, llave
 * invalida): lista lo que cada persona registro, sin inventar nada.
 */
export function resumenRespaldo(entradas: EntradaStandup[]): string {
  if (entradas.length === 0) return 'Nadie registro standup hoy.'
  const avances = entradas.map((e) => `- ${e.nombre}: ${e.hoy}`).join('\n')
  const bloqueos = entradas.filter((e) => e.bloqueos).map((e) => `- ${e.nombre}: ${e.bloqueos}`)
  return [
    '**Avances**',
    avances,
    '**Riesgos y bloqueos**',
    bloqueos.length ? bloqueos.join('\n') : 'Sin bloqueos reportados.',
    '_Resumen automatico sin IA: el servicio no estuvo disponible._'
  ].join('\n')
}
