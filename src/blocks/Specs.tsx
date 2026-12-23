import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text?: string; facts: string[] }

/** Tools or materials with their few figures, in columns. */
export const Specs: React.FC<SectionProps & { items: Item[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="specs">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{joined(i.title)}</h3>
          {i.text && (
            <p>
              <Md>{i.text}</Md>
            </p>
          )}
          <ul>
            {i.facts.map((f) => (
              <li key={f}>{joined(f)}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
    {note && (
      <p className="prose">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
