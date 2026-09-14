import React from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import { theme } from '../theme'

/** Fondo: niebla que se mueve muy despacio, nunca un solido plano. */
export const BgMesh: React.FC = () => {
  const frame = useCurrentFrame()
  const d1 = Math.sin(frame / 90) * 60
  const d2 = Math.cos(frame / 110) * 50
  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      <div
        style={{
          position: 'absolute',
          width: 1500,
          height: 1500,
          borderRadius: '50%',
          top: -600,
          left: -400 + d1,
          filter: 'blur(90px)',
          background: `radial-gradient(circle, ${theme.colors.acento}22, transparent 62%)`
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 1100,
          height: 1100,
          borderRadius: '50%',
          bottom: -500,
          right: -300 - d2,
          filter: 'blur(100px)',
          background: `radial-gradient(circle, ${theme.colors.bgElevado}, transparent 70%)`
        }}
      />
      {/* Capa de niebla: bandas translucidas que derivan lento, la metafora de marca */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(${100 + frame / 8}deg, transparent 30%, rgba(238,243,247,0.035) 48%, transparent 66%)`
        }}
      />
    </AbsoluteFill>
  )
}

/** Unifica el look. Encima del contenido, debajo del grano. */
export const Grade: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <AbsoluteFill style={{ backgroundColor: theme.colors.acento, mixBlendMode: 'soft-light', opacity: 0.16 }} />
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, rgba(0,0,0,0.22), transparent 26%, transparent 74%, rgba(0,0,0,0.32))'
      }}
    />
  </AbsoluteFill>
)

/** Grano procedural, sin asset. */
export const Grain: React.FC = () => {
  const frame = useCurrentFrame()
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        backgroundImage: noise,
        backgroundSize: '220px',
        backgroundPosition: `${(frame * 7) % 220}px ${(frame * 13) % 220}px`,
        opacity: 0.045,
        mixBlendMode: 'overlay'
      }}
    />
  )
}

export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: 'radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,0.4) 100%)'
    }}
  />
)

/** Stack de 5 capas que exige la skill remotion en cada escena. */
export const SceneShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <BgMesh />
    {children}
    <Grade />
    <Grain />
    <Vignette />
  </AbsoluteFill>
)
