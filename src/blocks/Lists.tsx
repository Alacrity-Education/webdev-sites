import React from 'react'
import { Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** `ordered` numbers the rows: use it only for things that happen one after the other. */
export const List: React.FC<SectionProps & { items: string[]; ordered?: boolean }> = ({ items, ordered, ...section }) => {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Section {...section}>
      <Tag className="rows">
        {items.map((text, i) => (
          <li key={i}>
            <Md t={section.t}>{text}</Md>
          </li>
        ))}
      </Tag>
    </Section>
  )
}

type Column = { title: string; who?: string; text: string; link?: Action }

/** Two or three columns under a dotted line: services, or the sides of an agreement. */
export const Columns: React.FC<SectionProps & { items: Column[] }> = ({ items, ...section }) => (
  <Section {...section} wide>
    <ul className={`columns columns-${items.length}`}>
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          {i.who && <p className="who">{i.who}</p>}
          <p>
            <Md t={section.t}>{i.text}</Md>
          </p>
          {i.link && (
            <p className="more">
              <a href={i.link.href}>{i.link.label}</a>
            </p>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
