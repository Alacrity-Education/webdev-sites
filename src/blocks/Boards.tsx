import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { title: string; thickness: number[]; widths: string; bevel?: boolean }

/** Cross-section of a board 120 mm wide, 1 unit = 1 mm, with tongue and groove. */
const Board: React.FC<{ t: number; bevel?: boolean }> = ({ t, bevel }) => {
  const [a, b] = [t * 0.36, t * 0.64]
  const c = bevel ? 4 : 0
  return (
    <svg aria-hidden="true" className="board" viewBox={`-1 -1 130 ${t + 2}`}>
      <path d={`M${c} 0H${120 - c}L120 ${c}V${a}h7V${b}h-7V${t}H0V${b}h7V${a}H0V${c}z`} />
      <path className="grain" d={`M18 ${t}Q60 ${t * -0.1} 102 ${t}M36 ${t}Q60 ${t * 0.3} 84 ${t}M10 ${t * 0.75}Q34 ${t * 0.12} 52 0M110 ${t * 0.75}Q86 ${t * 0.12} 68 0`} />
    </svg>
  )
}

/** Boards sold by thickness and width, all drawn at one scale. */
export const Boards: React.FC<SectionProps & { items: Item[]; labels: { thickness: string; width: string } }> = ({ items, labels, ...section }) => (
  <Section {...section}>
    <div className="boards">
      {items.map((i) => (
        <div key={i.title}>
          <h3>{joined(i.title)}</h3>
          <ul aria-label={labels.thickness}>
            {i.thickness.map((t) => (
              <li key={t}>
                <Board bevel={i.bevel} t={t} />
                <span>{`${t}\u00a0mm`}</span>
              </li>
            ))}
          </ul>
          <p>
            {labels.width}: <strong>{joined(i.widths)}</strong>
          </p>
        </div>
      ))}
    </div>
  </Section>
)
