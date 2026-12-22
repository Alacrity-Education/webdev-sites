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

/** Text, then the wide group photo at its own size, never enlarged. */
export const Team: React.FC<SectionProps & { image: Media; caption: string; actions?: Action[] }> = ({ image, caption, actions, ...section }) => (
  <Section {...section}>
    <figure className="team">
      <Picture media={image} />
      <figcaption>{caption}</figcaption>
    </figure>
    <Buttons actions={actions} />
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[]; source?: string }> = ({ items, source, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label + i.text}>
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

export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <Section>
    <Missing>
      <Md>{text}</Md>
    </Missing>
  </Section>
)
