import { beforeEach, describe, expect, it, vi } from 'vitest'

const createMock = vi.fn()

// Nunca se llama la API real en tests: se mockea el cliente completo.
vi.mock('@anthropic-ai/sdk', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@anthropic-ai/sdk')>()
  class AnthropicMock {
    messages = { create: createMock }
  }
  // Copia las clases de error estaticas (Anthropic.APIError, etc.) para que
  // los `instanceof` de llm.ts sigan siendo validos si algun test los ejercita.
  Object.assign(AnthropicMock, actual.default)
  return { ...actual, default: AnthropicMock }
})

const { resumirEstandups } = await import('../server/utils/llm')

beforeEach(() => {
  createMock.mockReset()
  process.env.ANTHROPIC_API_KEY = 'test-key'
})

describe('resumirEstandups', () => {
  it('arma el prompt con los standups y devuelve el texto de la respuesta', async () => {
    createMock.mockResolvedValue({ content: [{ type: 'text', text: 'resumen ok' }] })

    const resultado = await resumirEstandups([{ nombre: 'Ana', ayer: 'X', hoy: 'Y', bloqueos: null }])

    expect(resultado).toBe('resumen ok')
    expect(createMock).toHaveBeenCalledOnce()
    const args = createMock.mock.calls[0][0]
    expect(args.model).toBe('claude-haiku-4-5-20251001')
    expect(args.messages[0].content).toContain('Ana')
  })

  it('lanza error claro si falta ANTHROPIC_API_KEY', async () => {
    delete process.env.ANTHROPIC_API_KEY
    await expect(resumirEstandups([])).rejects.toThrow('Falta ANTHROPIC_API_KEY')
  })
})
