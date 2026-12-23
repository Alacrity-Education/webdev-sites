import React from 'react'
import { A, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Column = { title: string; text?: string; list?: string[]; link?: Action }

/** Kinds of work side by side, as text. */
export const Columns: React.FC<SectionProps & { items: Column[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="columns" data-n={items.length}>
      {items.map((c) => (
        <div key={c.title}>
          <h3>{joined(c.title)}</h3>
          {c.text && (
            <p>
              <Md>{c.text}</Md>
            </p>
          )}
          {c.list && (
            <ul className="bullets">
              {c.list.map((l) => (
                <li key={l}>
                  <Md>{l}</Md>
                </li>
              ))}
            </ul>
          )}
          {c.link && (
            <p className="more">
              <A href={c.link.href}>{c.link.label}</A>
            </p>
          )}
        </div>
      ))}
    </div>
  </Section>
)
