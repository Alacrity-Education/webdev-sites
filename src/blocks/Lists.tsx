import React from 'react'
import { A, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Items<T> = SectionProps & { items: T[] }

export const List: React.FC<Items<string> & { columns?: boolean }> = ({ items, columns, ...section }) => (
  <Section {...section}>
    <ul className={columns ? 'points columns' : 'points'}>
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
  </Section>
)

/** What a visitor can do here: name, explanation, where to read more. */
export const Offers: React.FC<Items<{ label: string; text: string; link?: Action }>> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section} wide>
      <ul className="offers">
        {items.map(({ label, text, link }) => (
          <li key={label}>
            <H>{label}</H>
            <p>
              <Md>{text}</Md>
            </p>
            {link && <A href={link.href}>{link.label}</A>}
          </li>
        ))}
      </ul>
    </Section>
  )
}
