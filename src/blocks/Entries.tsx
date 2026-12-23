import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export type Entry = { id?: string; title: string; href?: string; text?: string; missing?: boolean }

/** A ruled list: name on the left, explanation on the right. The whole row leads to the page, if there is one. */
export const Entries: React.FC<SectionProps & { items: Entry[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="entries">
      {items.map((e) => (
        <li className={e.href ? 'linked' : undefined} id={e.id} key={e.title}>
          <h3>{e.href ? <A href={e.href}>{joined(e.title)}</A> : joined(e.title)}</h3>
          {e.text && (
            <p className={e.missing ? 'missing' : undefined}>
              <Md>{e.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
