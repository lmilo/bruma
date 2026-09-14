import React from 'react'
import { AbsoluteFill, Composition, Sequence } from 'remotion'
import { loadFont as loadFraunces } from '@remotion/google-fonts/Fraunces'
import { loadFont as loadPlexSans } from '@remotion/google-fonts/IBMPlexSans'
import { loadFont as loadPlexMono } from '@remotion/google-fonts/IBMPlexMono'
import { BgMesh, Grade, Grain, Vignette } from './components/Layers'
import { Hook } from './scenes/Hook'
import { Context } from './scenes/Context'
import { Standup } from './scenes/Standup'
import { Resumen } from './scenes/Resumen'
import { Bitacora } from './scenes/Bitacora'
import { Payoff } from './scenes/Payoff'
import { Cta } from './scenes/Cta'

loadFraunces('normal', { weights: ['500', '600'] })
loadPlexSans('normal', { weights: ['400', '500', '600'] })
loadPlexMono('normal', { weights: ['400', '500'] })

// Duraciones en frames a 30fps. Ver design-rules.md de la skill remotion:
// HOOK / CONTEXT / BODY (3 beats) / PAYOFF / CTA.
const FPS = 30
const D = {
  hook: 45,
  contexto: 45,
  standup: 260,
  resumen: 260,
  bitacora: 260,
  payoff: 80,
  cta: 100
}
const TOTAL = Object.values(D).reduce((a, b) => a + b, 0) // 1050 = 35s

const Demo: React.FC = () => {
  let cursor = 0
  const tramo = (frames: number) => {
    const from = cursor
    cursor += frames
    return { from, durationInFrames: frames }
  }
  const hook = tramo(D.hook)
  const contexto = tramo(D.contexto)
  const standup = tramo(D.standup)
  const resumen = tramo(D.resumen)
  const bitacora = tramo(D.bitacora)
  const payoff = tramo(D.payoff)
  const cta = tramo(D.cta)

  return (
    <AbsoluteFill>
      <BgMesh />
      <Sequence {...hook}>
        <Hook duration={hook.durationInFrames} />
      </Sequence>
      <Sequence {...contexto}>
        <Context duration={contexto.durationInFrames} />
      </Sequence>
      <Sequence {...standup}>
        <Standup duration={standup.durationInFrames} />
      </Sequence>
      <Sequence {...resumen}>
        <Resumen duration={resumen.durationInFrames} />
      </Sequence>
      <Sequence {...bitacora}>
        <Bitacora duration={bitacora.durationInFrames} />
      </Sequence>
      <Sequence {...payoff}>
        <Payoff duration={payoff.durationInFrames} />
      </Sequence>
      <Sequence {...cta}>
        <Cta duration={cta.durationInFrames} />
      </Sequence>
      <Grade />
      <Grain />
      <Vignette />
    </AbsoluteFill>
  )
}

export const RemotionRoot: React.FC = () => (
  <Composition id="Demo" component={Demo} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
)
