import React from 'react'
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'
import { theme } from '../theme'

/** Entrada premium: opacidad + subida + escala juntas, nunca un fade solo. */
export const Entrance: React.FC<{
  delay?: number
  config?: keyof typeof theme.spring
  rise?: number
  style?: React.CSSProperties
  children: React.ReactNode
}> = ({ delay = 0, config = 'smooth', rise = 40, style, children }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const p = spring({ frame: frame - delay, fps, config: theme.spring[config] })
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [rise, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
        ...style
      }}
    >
      {children}
    </div>
  )
}

/** Revelado palabra por palabra. `per` = frames de stagger entre palabras. */
export const WordReveal: React.FC<{
  text: string
  delay?: number
  per?: number
  style?: React.CSSProperties
  acentoPalabra?: string
}> = ({ text, delay = 0, per = 3, style, acentoPalabra }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, ...style }}>
      {text.split(' ').map((word, i) => {
        const p = spring({ frame: frame - delay - i * per, fps, config: theme.spring.snappy })
        const esAcento = acentoPalabra && word.replace(/[.,]/g, '') === acentoPalabra
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: p,
              color: esAcento ? theme.colors.acento : undefined,
              textShadow: esAcento ? `0 0 40px ${theme.colors.glow}` : undefined,
              transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px)`
            }}
          >
            {word}
          </span>
        )
      })}
    </div>
  )
}

/**
 * Salida: mas rapida que la entrada, siempre clamp en ambos extremos.
 *
 * Recibe `duration` explicito (los frames de LA ESCENA, no del video entero):
 * dentro de un <Sequence>, `useCurrentFrame()` ya arranca en 0, pero
 * `useVideoConfig().durationInFrames` sigue siendo el de la composicion
 * completa — usarlo aqui dispararia la salida al final del video, no de la
 * escena.
 */
export function useExit(duration: number, startBefore = 12, endBefore = 2) {
  const frame = useCurrentFrame()
  const y = interpolate(frame, [duration - startBefore, duration - endBefore], [0, -36], {
    easing: theme.ease.in,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  })
  const o = interpolate(frame, [duration - startBefore, duration - endBefore], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  })
  return { transform: `translateY(${y}px)`, opacity: o }
}

/** Respiracion para lo que queda en pantalla mas de 2s. */
export function useBreathe(frame: number) {
  const scale = 1 + Math.sin(frame / 22) * 0.012
  const float = Math.sin(frame / 30) * 3
  return `scale(${scale}) translateY(${float}px)`
}
