import React from 'react'
import { A, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** One row per subject: its name on the left, what it covers on the right. */
export const Rows: React.FC<SectionProps & { items: { title: string; list: string[] }[]; more?: Action }> = ({ items, more, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="rows">
        {items.map((i) => (
          <li key={i.title}>
            <H>{joined(i.title)}</H>
            <ul className="bullets">
              {i.list.map((l) => (
                <li key={l}>
                  <Md>{l}</Md>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      {more && (
        <p>
          <A className="more" href={more.href}>
            {more.label}
          </A>
        </p>
      )}
    </Section>
  )
}
