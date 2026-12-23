import React from 'react'
import { type LeafName, Sign } from '@/components/Leaves'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The fields of certification, each with the sign it has on the first screen. */
export const Domains: React.FC<SectionProps & { items: { leaf: LeafName; name: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="domains">
      {items.map((d) => (
        <li className={`leaf-${d.leaf}`} key={d.name}>
          <Sign name={d.leaf} />
          <div>
            <h3>{joined(d.name)}</h3>
            <p>{joined(d.text)}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
