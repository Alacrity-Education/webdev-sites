import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Group = { title: string; items: [string, string, string][] }

/** The list of works, by kind: name, place, size. */
export const Refs: React.FC<SectionProps & { groups: Group[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="refs">
      {groups.map((g) => (
        <section key={g.title}>
          <h2>{g.title}</h2>
          <ul>
            {g.items.map(([name, place, size]) => (
              <li key={name + place + size}>
                <span>
                  <strong>{joined(name)}</strong> <span className="place">{joined(place)}</span>
                </span>
                <span className="size">{size.replaceAll(' ', '\u00a0')}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </Section>
)
