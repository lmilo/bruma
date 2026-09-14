import React from 'react'
import { theme } from '../theme'

/**
 * Espejo del `.panel-niebla` real de la app (_branding/TOKENS.md): blur en
 * reposo, nunca en la tarea. Aqui es siempre "en reposo" (contenido de
 * contexto, no un formulario), asi que el blur se queda encendido.
 */
export const GlassCard: React.FC<{
  children: React.ReactNode
  style?: React.CSSProperties
  width?: number
}> = ({ children, style, width = 620 }) => (
  <div
    style={{
      width,
      borderRadius: 28,
      background: 'rgba(17, 26, 34, 0.55)',
      backdropFilter: 'blur(18px) saturate(1.1)',
      border: `1px solid ${theme.colors.vidrioBorde}`,
      boxShadow: '0 40px 80px -20px rgba(0,0,0,0.6)',
      padding: 36,
      ...style
    }}
  >
    {children}
  </div>
)

export const Pill: React.FC<{ children: React.ReactNode; tono?: 'acento' | 'peligro' | 'exito' }> = ({
  children,
  tono = 'acento'
}) => (
  <span
    style={{
      display: 'inline-block',
      padding: '6px 16px',
      borderRadius: 999,
      fontFamily: theme.fonts.mono,
      fontSize: 20,
      letterSpacing: '0.02em',
      color: tono === 'acento' ? theme.colors.acentoTinta : theme.colors.tinta,
      background: tono === 'acento' ? theme.colors.acento : tono === 'peligro' ? theme.colors.peligro : theme.colors.exito
    }}
  >
    {children}
  </span>
)
