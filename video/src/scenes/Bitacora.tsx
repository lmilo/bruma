import React from 'react'
import { AbsoluteFill } from 'remotion'
import { theme } from '../theme'
import { Entrance, WordReveal, useExit } from '../components/Text'
import { GlassCard, Pill } from '../components/GlassCard'

export const Bitacora: React.FC<{ duration: number }> = ({ duration }) => {
  const exit = useExit(duration)
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', ...exit }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 72, width: 1500 }}>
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
            03 · bitácora de decisiones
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
            Se busca, no se recuerda
          </h2>
          <p style={{ fontFamily: theme.fonts.body, fontSize: 26, color: theme.colors.tintaMedia, marginTop: 20, maxWidth: 440 }}>
            "¿Por qué usamos Postgres?" — se busca, no se pregunta en el canal.
          </p>
        </Entrance>

        <Entrance delay={30} config="smooth" rise={50}>
          <GlassCard>
            <Entrance delay={44} config="bouncy" rise={0}>
              <Pill tono="acento">arquitectura</Pill>
            </Entrance>
            <div style={{ marginTop: 20 }}>
              <WordReveal
                text="Postgres sobre Mongo para el core"
                delay={54}
                per={2}
                style={{ fontFamily: theme.fonts.display, fontSize: 32, fontWeight: 600, color: theme.colors.tinta }}
              />
            </div>
            <div style={{ marginTop: 12 }}>
              <WordReveal
                text="Necesitamos transacciones reales entre pedidos e inventario."
                delay={68}
                per={1.5}
                style={{ fontFamily: theme.fonts.body, fontSize: 22, color: theme.colors.tintaMedia }}
              />
            </div>
          </GlassCard>
        </Entrance>
      </div>
    </AbsoluteFill>
  )
}
