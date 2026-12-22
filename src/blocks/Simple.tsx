import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { joined } from '@/utilities/text'
import { Missing, Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps & { quote?: string; actions?: Action[] }> = ({ quote, actions, ...section }) => (
  <Section {...section}>
    {quote && (
      <blockquote>
        <p>{joined(quote)}</p>
      </blockquote>
    )}
    <Buttons actions={actions} lang={section.lang} />
  </Section>
)

/** Two or three lists side by side. */
export const Columns: React.FC<SectionProps & { columns: { title: string; items: string[] }[]; after?: string; actions?: Action[] }> = ({ columns, after, actions, ...section }) => (
  <Section wide {...section}>
    <div className="columns" data-count={columns.length}>
      {columns.map((c) => (
        <div key={c.title}>
          <h3>{c.title}</h3>
          <ul>
            {c.items.map((i) => (
              <li key={i}>
                <Md lang={section.lang}>{i}</Md>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    {after && (
      <p className="measure">
        <Md lang={section.lang}>{after}</Md>
      </p>
    )}
    <Buttons actions={actions} lang={section.lang} />
  </Section>
)

export const Placeholder: React.FC<SectionProps & { missing: string }> = ({ missing, ...section }) => (
  <Section {...section}>
    <Missing lang={section.lang}>{missing}</Missing>
  </Section>
)
