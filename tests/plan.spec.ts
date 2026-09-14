import { describe, expect, it } from 'vitest'
import { aplicarLimiteFree, LIMITE_MIEMBROS_FREE, puedeAgregarMiembro } from '../server/utils/plan'

describe('puedeAgregarMiembro', () => {
  it('permite agregar en free por debajo del limite', () => {
    expect(puedeAgregarMiembro('free', LIMITE_MIEMBROS_FREE - 1)).toBe(true)
  })

  it('bloquea agregar en free al llegar al limite', () => {
    expect(puedeAgregarMiembro('free', LIMITE_MIEMBROS_FREE)).toBe(false)
  })

  it('nunca bloquea en pro', () => {
    expect(puedeAgregarMiembro('pro', 500)).toBe(true)
  })
})

describe('aplicarLimiteFree', () => {
  it('ignora el tag y limita a 20 en free', () => {
    expect(aplicarLimiteFree('free', { tag: 'arquitectura' })).toEqual({ tag: undefined, limit: 20 })
  })

  it('respeta el tag y no limita en pro', () => {
    expect(aplicarLimiteFree('pro', { tag: 'arquitectura' })).toEqual({ tag: 'arquitectura', limit: undefined })
  })
})
