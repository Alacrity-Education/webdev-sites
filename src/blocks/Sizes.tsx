import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** `length` and `height` in mm. `round`: a turned part, drawn with its centre line; otherwise a bath, drawn with its level. */
type Size = { title: string; text: string; length: number; height: number; round?: boolean }

/** The longest size on the page takes the whole column; every other one is drawn at the same scale. */
const SCALE = 1600

/** Largest sizes drawn like a workshop drawing: outline, centre line, dimensions. All at one scale. */
export const Sizes: React.FC<SectionProps & { items: Size[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="sizes">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{joined(s.title)}</h3>
          <p>{joined(s.text)}</p>
          <div aria-hidden="true" className="drawing" style={{ '--w': s.length / SCALE } as React.CSSProperties}>
            <svg preserveAspectRatio="none" style={{ aspectRatio: `${s.length} / ${s.height}` }} viewBox="0 0 100 100">
              <rect className="part" height="100" width="100" />
              {s.round ? <path className="axis" d="M0 50H100" /> : <path className="level" d="M0 12H100" />}
            </svg>
            <span className="dim dim-h">{s.round ? `Ø${s.height}` : s.height}</span>
            <span className="dim dim-l">{s.length} mm</span>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
