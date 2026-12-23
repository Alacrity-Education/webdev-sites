import React from 'react'
import { Section, type SectionProps } from './Section'

/** The largest window and door of a system, drawn to one scale from the published measures (1 unit = 10 mm). */
const Leaf: React.FC<{ x: number; w: number; h: number; door?: boolean; label: string }> = ({ x, w, h, door, label }) => {
  const y = 260 - h
  return (
    <>
      <rect className="b-cobalt" height={h} width={w} x={x} y={y} />
      <rect className="b-glass" height={h - (door ? 26 : 16)} width={w - 16} x={x + 8} y={y + 8} />
      <path className="b-pull" d={`M${x + w - 4} ${y + h / 2 - 6}v16`} />
      <path className="b-dim" d={`M${x} 272v10M${x + w} 272v10M${x} 277H${x + w}M${x + w + 10} ${y}h10M${x + w + 10} 260h10M${x + w + 15} ${y}V260`} />
      <text textAnchor="middle" x={x + w / 2} y="298">
        {w * 10} mm
      </text>
      <text textAnchor="middle" transform={`translate(${x + w + 32} ${260 - h / 2}) rotate(-90)`}>
        {h * 10} mm
      </text>
      <text className="b-name" textAnchor="middle" x={x + w / 2} y="326">
        {label}
      </text>
    </>
  )
}

export const MaxSizes: React.FC<SectionProps & { window: [number, number]; door: [number, number]; alt: string }> = ({ window: win, door, alt, ...section }) => (
  <Section {...section}>
    <svg aria-label={alt} className="sizes" role="img" viewBox="0 0 400 336">
      <Leaf h={win[1] / 10} label="Fereastră" w={win[0] / 10} x={10} />
      <Leaf door h={door[1] / 10} label="Ușă" w={door[0] / 10} x={216} />
    </svg>
  </Section>
)
