import React from 'react'
import { A, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; id?: string; text?: string; list?: string[]; link?: Action }

/** Short texts or lists side by side. Without a heading of its own, the items are the page's sections. */
export const Columns: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => {
  const Heading = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className={items.length === 2 ? 'columns columns-2' : 'columns'}>
        {items.map((i) => (
          <li id={i.id} key={i.title}>
            <Heading>{joined(i.title)}</Heading>
            {i.text && (
              <p>
                <Md>{i.text}</Md>
              </p>
            )}
            {i.list && (
              <ul className="bullets">
                {i.list.map((l) => (
                  <li key={l}>{joined(l)}</li>
                ))}
              </ul>
            )}
            {i.link && (
              <p>
                <A href={i.link.href}>{joined(i.link.label)}</A>
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}
