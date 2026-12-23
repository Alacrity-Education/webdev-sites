import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Row = { title: string; size?: string; text?: string }

/** Products with their published sizes. Three columns on wide screens, stacked on phones. */
export const Specs: React.FC<SectionProps & { items: Row[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="specs">
      {items.map((r) => (
        <li key={r.title + r.size}>
          <strong>{joined(r.title)}</strong>
          {r.size && <span className="size">{joined(r.size)}</span>}
          {r.text && (
            <p>
              <Md>{r.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ul>
    {note && (
      <p className="muted">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
