import React from 'react'
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion'
import { theme } from '../theme'
import { WordReveal, useExit } from '../components/Text'

/** Tarjetas dispersas: la informacion existe, esta repartida — Slack, Notion, memoria. */
const fragmentos = ['#standup', 'notion.so/…', '"¿ya viste el hilo?"', 'reunión 3:00pm']

export const Context: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame()
  const exit = useExit(duration)
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', ...exit }}>
      <div style={{ position: 'relative', width: 900, height: 260 }}>
        {fragmentos.map((f, i) => {
          const drift = Math.sin(frame / 40 + i) * 10
          const x = [-320, -60, 220, 60][i]
          const y = [-70, 60, -30, 90][i]
          const op = interpolate(frame, [i * 4, i * 4 + 14], [0, 0.55], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          })
          return (
            <div
              key={f}
              style={{
                position: 'absolute',
                left: `calc(50% + ${x + drift}px)`,
                top: `calc(50% + ${y}px)`,
                transform: 'translate(-50%, -50%)',
                opacity: op,
                fontFamily: theme.fonts.mono,
                fontSize: 22,
                color: theme.colors.tintaTenue,
                padding: '10px 16px',
                borderRadius: 14,
                border: `1px solid ${theme.colors.vidrioBorde}`,
                filter: 'blur(0.4px)'
              }}
            >
              {f}
            </div>
          )
        })}
      </div>
      <WordReveal
        text="Tu equipo trabaja disperso. La información, también."
        delay={22}
        per={2}
        acentoPalabra="disperso."
        style={{ marginTop: 40, fontFamily: theme.fonts.body, fontSize: 40, color: theme.colors.tinta, justifyContent: 'center' }}
      />
    </AbsoluteFill>
  )
}
