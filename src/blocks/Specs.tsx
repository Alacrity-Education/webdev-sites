import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** What a label can be made of, one column per choice. */
export const Specs: React.FC<SectionProps & { items: { title: string; values: string[] }[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <dl className="specs">
      {items.map((i) => (
        <div key={i.title}>
          <dt>{i.title}</dt>
          {i.values.map((v) => (
            <dd key={v}>{joined(v)}</dd>
          ))}
        </div>
      ))}
    </dl>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
