import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The pages of a section, or services with an address of their own (`id`), one per row. */
export const Links: React.FC<SectionProps & { items: { title: string; text?: string; href?: string; id?: string; after?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="lines">
      {items.map((l) => (
        <li id={l.id} key={l.title}>
          <h2>{l.href ? <A href={l.href}>{joined(l.title)}</A> : joined(l.title)}</h2>
          <div>
            {l.text && (
              <p>
                <Md>{l.text}</Md>
              </p>
            )}
            {l.after && (
              <p>
                <Md>{l.after}</Md>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
