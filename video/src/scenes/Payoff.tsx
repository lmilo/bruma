import React from 'react'
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'
import { theme } from '../theme'
import { WordReveal, useExit } from '../components/Text'
import { Spark } from '../components/Spark'

const tarjetas = [
  { titulo: 'Standup', sub: 'async', desde: { x: -520, y: -60 } },
  { titulo: 'Resumen IA', sub: 'diario', desde: { x: 0, y: -340 } },
  { titulo: 'Bitácora', sub: 'buscable', desde: { x: 520, y: -60 } }
]

export const Payoff: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const exit = useExit(duration)
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', ...exit }}>
      <div style={{ position: 'relative', width: 40, height: 40 }}>
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }}>
          <Spark delay={0} size={200} />
        </div>
        {tarjetas.map((t, i) => {
          const p = spring({ frame: frame - i * 5, fps, config: theme.spring.smooth })
          const x = interpolate(p, [0, 1], [t.desde.x, [-220, 0, 220][i]])
          const y = interpolate(p, [0, 1], [t.desde.y, 130])
          return (
            <div
              key={t.titulo}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: `translate(-50%,-50%) translate(${x}px, ${y}px) scale(${p})`,
                opacity: p,
                width: 220,
                padding: '20px 22px',
                borderRadius: 20,
                background: 'rgba(17, 26, 34, 0.6)',
                border: `1px solid ${theme.colors.vidrioBorde}`,
                boxShadow: '0 30px 60px -15px rgba(0,0,0,0.55)'
              }}
            >
              <p style={{ margin: 0, fontFamily: theme.fonts.display, fontSize: 24, fontWeight: 600, color: theme.colors.tinta }}>
                {t.titulo}
              </p>
              <p style={{ margin: '4px 0 0', fontFamily: theme.fonts.mono, fontSize: 16, color: theme.colors.acento }}>{t.sub}</p>
            </div>
          )
        })}
      </div>
      <div style={{ marginTop: 260 }}>
        <WordReveal
          text="Todo en un lugar."
          delay={30}
          per={4}
          acentoPalabra="lugar."
          style={{ fontFamily: theme.fonts.display, fontSize: 52, fontWeight: 600, color: theme.colors.tinta, justifyContent: 'center' }}
        />
      </div>
    </AbsoluteFill>
  )
}
