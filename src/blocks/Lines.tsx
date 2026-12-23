import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Line = { title: string; text?: string; href?: string; id?: string }

/** A list of services or products: name, and a page or a note where there is one. */
export const Lines: React.FC<SectionProps & { items: Line[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="lines">
      {items.map((l, i) => (
        <li id={l.id} key={i}>
          <h3>{l.href ? <A href={l.href}>{l.title}</A> : joined(l.title)}</h3>
          {l.text && (
            <p className="line-text">
              <Md>{l.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
