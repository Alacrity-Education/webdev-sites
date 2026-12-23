import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Missing, Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps & { actions?: Action[]; missing?: string }> = ({ actions, missing, ...section }) => (
  <Section {...section}>
    <Buttons actions={actions} />
    {missing && <Missing>{missing}</Missing>}
  </Section>
)

/** The kinds of tests the laboratory names, beside what they cost. */
export const Kinds: React.FC<SectionProps & { items: string[]; actions?: Action[] }> = ({ items, actions, id, title, text, tone }) => (
  <Section id={id} tone={tone}>
    <div className="kinds">
      <div className="stack">
        <h2>{title}</h2>
        {text?.map((p) => (
          <p key={p}>
            <Md>{p}</Md>
          </p>
        ))}
        <Buttons actions={actions} />
      </div>
      <ul className="columns">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  </Section>
)

export const Gallery: React.FC<SectionProps & { images: Media[]; captions: string[]; actions?: Action[] }> = ({ images, captions, actions, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {images.map((m, i) => (
        <li key={m.id}>
          <figure>
            <Picture media={m} />
            <figcaption>{captions[i]}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
