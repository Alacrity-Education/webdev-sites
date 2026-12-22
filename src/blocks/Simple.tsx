import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Missing, Section, type SectionProps, Source } from './Section'

export const Text: React.FC<SectionProps & { actions?: Action[] }> = ({ actions, ...section }) => (
  <Section {...section}>
    <Buttons actions={actions} />
  </Section>
)

export const Photo: React.FC<SectionProps & { image: Media; actions?: Action[] }> = ({ image, actions, id, title, text, tone }) => (
  <Section id={id} tone={tone}>
    <div className="split">
      <div className="stack">
        <h2>{title}</h2>
        {text?.map((p) => (
          <p key={p}>
            <Md>{p}</Md>
          </p>
        ))}
        <Buttons actions={actions} />
      </div>
      <Picture className="cutout" media={image} />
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
          <Md>{i}</Md>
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

export const Placeholder: React.FC<{ id?: string; title?: string; text: string }> = ({ id, title, text }) => (
  <Section id={id} title={title}>
    <Missing>
      <Md>{text}</Md>
    </Missing>
  </Section>
)
