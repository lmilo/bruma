import React from 'react'
import { AbsoluteFill } from 'remotion'
import { theme } from '../theme'
import { Entrance, WordReveal, useExit } from '../components/Text'

export const Hook: React.FC<{ duration: number }> = ({ duration }) => {
  const exit = useExit(duration)
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', ...exit }}>
      <Entrance delay={0} config="bouncy" rise={30}>
        <h1
          style={{
            margin: 0,
            fontFamily: theme.fonts.display,
            fontWeight: 600,
            fontSize: 170,
            letterSpacing: '-0.02em',
            color: theme.colors.tinta
          }}
        >
          Bruma
        </h1>
      </Entrance>
      <WordReveal
        text="El equipo, sin niebla."
        delay={14}
        per={3}
        style={{
          marginTop: 18,
          fontFamily: theme.fonts.body,
          fontSize: 34,
          color: theme.colors.tintaMedia,
          justifyContent: 'center'
        }}
      />
    </AbsoluteFill>
  )
}
