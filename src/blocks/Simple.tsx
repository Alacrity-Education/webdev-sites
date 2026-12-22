import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Missing, Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps & { actions?: Action[] }> = ({ actions, ...section }) => (
  <Section {...section}>
    <Buttons actions={actions} lang={section.lang} />
  </Section>
)

export const Photo: React.FC<SectionProps & { image: Media; actions?: Action[] }> = ({ image, actions, title, text, ...section }) => (
  <Section {...section}>
    <div className="split">
      <div className="stack">
        {title && <h2>{title}</h2>}
        <Paragraphs lang={section.lang} text={text} />
        <Buttons actions={actions} lang={section.lang} />
      </div>
      <Picture className="photo" media={image} />
    </div>
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i, n) => (
        <div key={n}>
          <dt>{i.label}</dt>
          <dd>
            <Md lang={section.lang}>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
    {actions && (
      <div className="after">
        <Buttons actions={actions} lang={section.lang} />
      </div>
    )}
  </Section>
)

export const List: React.FC<SectionProps & { items: string[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="rows rows-one">
      {items.map((i, n) => (
        <li key={n}>
          <Md lang={section.lang}>{i}</Md>
        </li>
      ))}
    </ul>
    {actions && (
      <div className="after">
        <Buttons actions={actions} lang={section.lang} />
      </div>
    )}
  </Section>
)

/** Numbered with letters, as in the law: a), b), c). */
export const Clauses: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="clauses">
      {items.map((i, n) => (
        <li key={n}>
          <Md lang={section.lang}>{i}</Md>
        </li>
      ))}
    </ol>
  </Section>
)

export const Placeholder: React.FC<SectionProps & { missing: string }> = ({ missing, ...section }) => (
  <Section {...section}>
    <Missing lang={section.lang}>{missing}</Missing>
  </Section>
)
