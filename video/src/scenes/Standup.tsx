import React from 'react'
import { AbsoluteFill } from 'remotion'
import { theme } from '../theme'
import { Entrance, WordReveal, useExit } from '../components/Text'
import { GlassCard } from '../components/GlassCard'

export const Standup: React.FC<{ duration: number }> = ({ duration }) => {
  const exit = useExit(duration)
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', ...exit }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 72, width: 1500 }}>
        <Entrance delay={4} config="smooth" style={{ width: 560 }}>
          <p
            style={{
              fontFamily: theme.fonts.mono,
              fontSize: 20,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: theme.colors.acento,
              margin: 0
            }}
          >
            01 · standup async
          </p>
          <h2
            style={{
              fontFamily: theme.fonts.display,
              fontSize: 56,
              fontWeight: 600,
              lineHeight: 1.08,
              color: theme.colors.tinta,
              margin: '14px 0 0'
            }}
          >
            Treinta segundos, no una llamada
          </h2>
          <p style={{ fontFamily: theme.fonts.body, fontSize: 26, color: theme.colors.tintaMedia, marginTop: 20, maxWidth: 460 }}>
            Ayer, hoy, y un bloqueo si lo hay. Nada más.
          </p>
        </Entrance>

        <Entrance delay={30} config="smooth" rise={50}>
          <GlassCard>
            <Campo etiqueta="Ayer" texto="Cerré el endpoint de facturación" delay={44} />
            <Campo etiqueta="Hoy" texto="Reviso el PR de onboarding" delay={58} />
            <Campo etiqueta="Bloqueo" texto="Esperando acceso a Neon" delay={72} tono="peligro" />
          </GlassCard>
        </Entrance>
      </div>
    </AbsoluteFill>
  )
}

const Campo: React.FC<{ etiqueta: string; texto: string; delay: number; tono?: 'peligro' }> = ({
  etiqueta,
  texto,
  delay,
  tono
}) => (
  <div style={{ marginBottom: 22 }}>
    <p style={{ fontFamily: theme.fonts.mono, fontSize: 18, color: theme.colors.tintaTenue, margin: '0 0 6px' }}>{etiqueta}</p>
    <WordReveal
      text={texto}
      delay={delay}
      per={2}
      style={{ fontFamily: theme.fonts.body, fontSize: 24, color: tono === 'peligro' ? theme.colors.peligro : theme.colors.tinta }}
    />
  </div>
)
