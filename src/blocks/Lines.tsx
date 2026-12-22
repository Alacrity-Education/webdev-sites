import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Line = { title: string; maker?: string; text?: string; href?: string; id?: string }

/** The product lines of one material: product, producer, and a page or a note where there is one. */
export const Lines: React.FC<SectionProps & { items: Line[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="lines">
      {items.map((l, i) => (
        <li id={l.id} key={i}>
          <h3>{l.href ? <A href={l.href}>{l.title}</A> : joined(l.title)}</h3>
          {l.maker && <p className="maker">{l.maker}</p>}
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
