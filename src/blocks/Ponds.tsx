import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The ponds by useful area; the length of a bar follows the hectares. */
export const Ponds: React.FC<SectionProps & { items: { name: string; ha: number }[]; note?: string }> = ({ items, note, ...section }) => {
  const max = Math.max(...items.map((i) => i.ha))
  return (
    <Section {...section}>
      <ul className="ponds">
        {items.map((i) => (
          <li key={i.name}>
            <strong>{i.name}</strong>
            <span aria-hidden="true" className="bar">
              <span style={{ width: `${(i.ha / max) * 100}%` }} />
            </span>
            <span>{i.ha.toLocaleString('ro-RO', { minimumFractionDigits: 2 })}&nbsp;ha</span>
          </li>
        ))}
      </ul>
      {note && <p className="note">{joined(note)}</p>}
    </Section>
  )
}
