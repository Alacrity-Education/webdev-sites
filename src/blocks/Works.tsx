import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Group = { title: string; items: { place: string; text: string }[] }

/** Works grouped by region: the place, then what was done there. */
export const Works: React.FC<SectionProps & { groups: Group[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    {groups.map((g) => (
      <section className="works" key={g.title}>
        <h3>{joined(g.title)}</h3>
        <ul>
          {g.items.map((i) => (
            <li key={i.place + i.text}>
              <strong>{joined(i.place)}</strong>
              <span>{joined(i.text)}</span>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </Section>
)
