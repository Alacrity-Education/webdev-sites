import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** How an order goes, in order. The numbers sit in the shield of the logo. */
export const Steps: React.FC<SectionProps & { items: { title: string; text: string }[]; note?: string; actions?: Action[] }> = ({
  items,
  note,
  actions,
  ...section
}) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ol className="steps">
        {items.map((s, i) => (
          <li key={s.title}>
            <svg aria-hidden="true" height="56" viewBox="0 0 50 58" width="48">
              <path d="M2 8c8 4 15 3 23-2 8-5 15-6 23-3v30c0 11-9 18-23 24C11 51 2 44 2 33z" />
              <text textAnchor="middle" x="25" y="38">
                {i + 1}
              </text>
            </svg>
            <div>
              <H>{s.title}</H>
              <p>
                <Md>{s.text}</Md>
              </p>
            </div>
          </li>
        ))}
      </ol>
      {note && (
        <p className="source">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </Section>
  )
}
