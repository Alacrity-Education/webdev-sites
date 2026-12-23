import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type System = { place: string; county: string; kind: string; wind?: string; solar?: string; rest?: string }

/** The monitored systems: place and equipment. */
export const Systems: React.FC<SectionProps & { items: System[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="systems">
      {items.map((s) => (
        <li key={s.place}>
          <h3>
            {s.place} <span>{s.county}</span>
          </h3>
          <p className="system-kind">{joined(s.kind)}</p>
          <dl>
            {(
              [
                ['Fotovoltaic', s.solar],
                ['Eolian', s.wind],
                ['Invertor și baterii', s.rest],
              ] as const
            ).map(
              ([k, v]) =>
                v && (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{joined(v)}</dd>
                  </div>
                ),
            )}
          </dl>
        </li>
      ))}
    </ul>
  </Section>
)
