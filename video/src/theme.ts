// theme.ts — fuente única de verdad. Nunca un color/easing/spring suelto en un
// componente. Paleta calcada de _branding/TOKENS.md (modo oscuro real de la app).
import { Easing } from 'remotion'

export const theme = {
  colors: {
    bg: '#0a1016',
    bgElevado: '#111a22',
    vidrioBorde: 'rgba(238, 243, 247, 0.10)',
    tinta: '#eef3f7',
    tintaMedia: '#9fb0bd',
    tintaTenue: '#64737f',
    acento: '#e6a04a', // ambar — el sol que corta la niebla. Unico hero color.
    acentoFuerte: '#f0ae60',
    acentoTinta: '#201404',
    exito: '#45b884',
    peligro: '#d9635f',
    glow: 'rgba(230, 160, 74, 0.45)'
  },
  fonts: {
    // Fraunces: serif con caracter, no un geometrico generico — Bruma no
    // vende "productividad como estilo de vida" (ver _branding/BRAND.md).
    display: 'Fraunces',
    body: 'IBM Plex Sans',
    mono: 'IBM Plex Mono'
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.83, 0, 0.17, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0)
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 }
  }
} as const
