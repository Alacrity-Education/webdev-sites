import React from 'react'
import { A, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Bullets } from './Bullets'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text?: string; list?: string[]; link?: Action }

/** Two or three texts side by side. */
export const Columns: React.FC<SectionProps & { items: Item[]; note?: string }> = ({ items, note, ...section }) => {
  const Name = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="columns">
        {items.map((i) => (
          <div key={i.title}>
            <Name>{i.title}</Name>
            {i.text && <p>{joined(i.text)}</p>}
            {i.list && <Bullets items={i.list} />}
            {i.link && <A href={i.link.href}>{i.link.label}</A>}
          </div>
        ))}
      </div>
      {note && (
        <p>
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}
