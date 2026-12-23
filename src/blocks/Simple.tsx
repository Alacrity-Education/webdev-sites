import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Missing, Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps & { actions?: Action[] }> = ({ actions, ...section }) => (
  <Section {...section}>
    <Buttons actions={actions} />
  </Section>
)

/** A photo beside its text, never larger than the file. */
export const Photo: React.FC<SectionProps & { image: Media; actions?: Action[] }> = ({ image, actions, id, title, text, tone }) => (
  <Section id={id} tone={tone}>
    <div className="with-photo">
      <Picture media={image} />
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

export const Gallery: React.FC<SectionProps & { images: Media[] }> = ({ images, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {images.map((m) => (
        <li key={m.id}>
          <Picture media={m} />
        </li>
      ))}
    </ul>
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[]; actions?: Action[]; missing?: string }> = ({ items, actions, missing, ...section }) => (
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
    {missing && <Missing>{missing}</Missing>}
    <div className="after">
      <Buttons actions={actions} />
    </div>
  </Section>
)

export const List: React.FC<SectionProps & { items: string[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="fields">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
    <div className="after">
      <Buttons actions={actions} />
    </div>
  </Section>
)
