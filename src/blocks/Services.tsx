import React from 'react'
import { A, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; link: Action }

/** What the company does, as numberless rows: name, one sentence, a link to the details. */
export const Services: React.FC<SectionProps & { items: Item[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          <p>{joined(i.text)}</p>
          <A href={i.link.href}>{i.link.label}</A>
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
