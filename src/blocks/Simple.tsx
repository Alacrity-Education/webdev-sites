import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Missing, Section, type SectionProps, Source } from './Section'

export const Text: React.FC<SectionProps & { actions?: Action[] }> = ({ actions, ...section }) => (
  <Section {...section}>
    <Buttons actions={actions} />
  </Section>
)

/** Text on one side, a list on the other. */
export const Split: React.FC<SectionProps & { items: string[]; actions?: Action[] }> = ({ items, actions, id, title, text, tone }) => (
  <Section id={id} tone={tone}>
    <div className="split">
      <div className="stack">
        {title && <h2>{title}</h2>}
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <ul className="rows rows-one">
        {items.map((i) => (
          <li key={i}>
            <span>
              <Md>{i}</Md>
            </span>
          </li>
        ))}
      </ul>
    </div>
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[]; source?: string }> = ({ items, source, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{i.label}</dt>
          <dd>
            <Md>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
    {source && (
      <Source>
        <Md>{source}</Md>
      </Source>
    )}
  </Section>
)

export const List: React.FC<SectionProps & { items: string[]; source?: string }> = ({ items, source, ...section }) => (
  <Section {...section}>
    <ul className="rows">
      {items.map((i) => (
        <li key={i}>
          <span>
            <Md>{i}</Md>
          </span>
        </li>
      ))}
    </ul>
    {source && (
      <Source>
        <Md>{source}</Md>
      </Source>
    )}
  </Section>
)

/** Numbered with letters, as in the law: a), b), c). */
export const Clauses: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="clauses">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ol>
  </Section>
)

export const Placeholder: React.FC<SectionProps & { missing: string }> = ({ missing, ...section }) => (
  <Section {...section}>
    <Missing>
      <Md>{missing}</Md>
    </Missing>
  </Section>
)
