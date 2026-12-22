import React from 'react'
import type { Colour, WaymarkData } from '@/types'

/** Trail paint, as it is on the trees: the sign in colour, on a white square. */
export const PAINT: Record<Colour, string> = { albastru: '#1d5fb4', rosu: '#cf2233', galben: '#f0b400' }

export const waymarkName = ({ shape, colour }: WaymarkData) => {
  const f = shape === 'banda' || shape === 'cruce'
  const c = colour === 'rosu' ? (f ? 'roșie' : 'roșu') : colour === 'galben' ? (f ? 'galbenă' : 'galben') : f ? 'albastră' : 'albastru'
  return `${shape === 'banda' ? 'bandă' : shape} ${c}`
}

export const Waymark: React.FC<{ mark: WaymarkData; className?: string; label?: boolean }> = ({
  mark,
  className = '',
  label = true,
}) => (
  <svg
    viewBox="0 0 24 24"
    className={`waymark ${className}`}
    {...(label ? { role: 'img', 'aria-label': `marcaj ${waymarkName(mark)}` } : { 'aria-hidden': true })}
  >
    <rect x=".5" y=".5" width="23" height="23" fill="#fff" stroke="#12312f" strokeOpacity=".35" />
    <g fill={PAINT[mark.colour]}>
      {mark.shape === 'triunghi' && <path d="M12 4 21 20H3z" />}
      {mark.shape === 'cruce' && <path d="M9 3.5h6V9h5.5v6H15v5.5H9V15H3.5V9H9z" />}
      {mark.shape === 'punct' && <circle cx="12" cy="12" r="7.5" />}
      {mark.shape === 'banda' && <path d="M8 1h8v22H8z" />}
    </g>
  </svg>
)
