import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Row = { name: string; text?: string; area: string; tiles: number }

/** Floor areas laid out in tiles: each square stands for the same area, in rows of at most 25. */
export const Tiles: React.FC<SectionProps & { items: Row[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="areas">
      {items.map((r) => (
        <li key={r.name}>
          <div>
            <h3>{joined(r.name)}</h3>
            <p className="area">{joined(r.area)}</p>
            {r.text && <p>{joined(r.text)}</p>}
          </div>
          <div aria-hidden="true" className="tiles-box">
            <div className="tiles" style={{ '--c': Math.min(r.tiles, 25), '--r': Math.ceil(r.tiles / 25) } as React.CSSProperties} />
          </div>
        </li>
      ))}
    </ul>
    {note && <p className="prose">{joined(note)}</p>}
  </Section>
)
