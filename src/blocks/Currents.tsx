import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Row = { value: string; items: { label: string; href?: string; text: string }[] }

/** Enclosure systems by nominal current. */
export const Currents: React.FC<SectionProps & { rows: Row[]; note?: string }> = ({ rows, note, ...section }) => (
  <Section {...section}>
    <ul className="currents">
      {rows.map((r) => (
        <li key={r.value}>
          <p className="current">
            <span>până la</span> {r.value.replace(' ', '\u00a0')}
          </p>
          <div>
            {r.items.map((i) => (
              <p key={i.label}>
                {i.href ? <A href={i.href}>{joined(i.label)}</A> : <strong>{joined(i.label)}</strong>}
                <span>{joined(i.text)}</span>
              </p>
            ))}
          </div>
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
