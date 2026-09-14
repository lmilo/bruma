import React from 'react'
import { spring, useCurrentFrame, useVideoConfig } from 'remotion'
import { theme } from '../theme'

/** Marca de rayos radiales: se usa una sola vez, en el cierre. */
export const Spark: React.FC<{ delay?: number; size?: number }> = ({ delay = 0, size = 220 }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const rays = 12
  const contenedor = spring({ frame: frame - delay, fps, config: theme.spring.bouncy })
  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        transform: `scale(${contenedor}) rotate(${interpolateAngle(contenedor)}deg)`,
        filter: `drop-shadow(0 0 ${size * 0.25}px ${theme.colors.glow})`
      }}
    >
      {Array.from({ length: rays }).map((_, i) => {
        const p = spring({ frame: frame - delay - i * 1.2, fps, config: theme.spring.snappy })
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: size * 0.07,
              height: size * 0.42 * p,
              background: theme.colors.acento,
              borderRadius: size,
              transformOrigin: '50% 0%',
              transform: `translateX(-50%) rotate(${(360 / rays) * i}deg) translateY(${size * 0.09}px)`
            }}
          />
        )
      })}
    </div>
  )
}

function interpolateAngle(p: number) {
  return -120 + 120 * p
}
