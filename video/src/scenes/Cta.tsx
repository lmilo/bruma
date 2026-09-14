import React from 'react'
import { AbsoluteFill } from 'remotion'
import { theme } from '../theme'
import { Entrance, WordReveal } from '../components/Text'

export const Cta: React.FC<{ duration: number }> = () => (
  <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
    <WordReveal
      text="Empieza en un minuto."
      delay={0}
      per={4}
      style={{ fontFamily: theme.fonts.display, fontSize: 60, fontWeight: 600, color: theme.colors.tinta, justifyContent: 'center' }}
    />
    <Entrance delay={22} config="bouncy">
      <div
        style={{
          marginTop: 34,
          padding: '18px 44px',
          borderRadius: 999,
          background: theme.colors.acento,
          color: theme.colors.acentoTinta,
          fontFamily: theme.fonts.body,
          fontWeight: 600,
          fontSize: 30,
          boxShadow: `0 0 60px ${theme.colors.glow}, 0 0 120px ${theme.colors.glow}`
        }}
      >
        Crea tu cuenta gratis
      </div>
    </Entrance>
    <Entrance delay={40} config="smooth">
      <p style={{ marginTop: 26, fontFamily: theme.fonts.mono, fontSize: 22, color: theme.colors.tintaTenue }}>bruma.example.com</p>
    </Entrance>
  </AbsoluteFill>
)
