import React from 'react'
import { AbsoluteFill } from 'remotion'
import { theme } from '../theme'
import { Entrance, WordReveal, useExit } from '../components/Text'
import { GlassCard } from '../components/GlassCard'
import { Spark } from '../components/Spark'

export const Resumen: React.FC<{ duration: number }> = ({ duration }) => {
  const exit = useExit(duration)
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', ...exit }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 72, width: 1500 }}>
        <Entrance delay={26} config="smooth" rise={50}>
          <GlassCard width={680}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
              <div style={{ transform: 'scale(0.34)', transformOrigin: 'left center', marginLeft: -70, marginTop: -70 }}>
                <Spark delay={4} size={220} />
              </div>
              <p
                style={{
                  fontFamily: theme.fonts.mono,
                  fontSize: 18,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: theme.colors.tintaTenue,
                  margin: 0
                }}
              >
                Resumen de hoy · Bruma IA
              </p>
            </div>
            <WordReveal
              text="El equipo avanzó en facturación y onboarding. Un bloqueo real: acceso a Neon pendiente. Nadie más reportó riesgos."
              delay={20}
              per={2}
              style={{ fontFamily: theme.fonts.body, fontSize: 27, lineHeight: 1.5, color: theme.colors.tinta }}
            />
          </GlassCard>
        </Entrance>

        <Entrance delay={4} config="smooth" style={{ width: 520 }}>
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
            02 · resumen por ia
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
            Un párrafo que nadie escribió
          </h2>
          <p style={{ fontFamily: theme.fonts.body, fontSize: 26, color: theme.colors.tintaMedia, marginTop: 20, maxWidth: 440 }}>
            Avances, riesgos, quién necesita ayuda. Sin dashboard de veinte métricas.
          </p>
        </Entrance>
      </div>
    </AbsoluteFill>
  )
}
