import React from 'react'
import type { Media } from '@/types'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps> = (p) => <Section {...p} />

/** Text beside a photo; `flip` puts the photo first. */
export const Photo: React.FC<SectionProps & { image: Media; flip?: boolean; crop?: string; items?: string[] }> = ({
  image,
  flip,
  crop,
  items,
  title,
  text,
  actions,
  ...section
}) => (
  <Section {...section}>
    <div className={`split${flip ? ' flip' : ''}`}>
      <div className="stack">
        {title && <h2>{title}</h2>}
        <Paragraphs text={text} />
        {items && <Dots items={items} />}
        <Buttons actions={actions} />
      </div>
      <Picture crop={crop} media={image} />
    </div>
  </Section>
)

const Dots: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="dots">
    {items.map((i, n) => (
      <li key={n}>
        <Md>{i}</Md>
      </li>
    ))}
  </ul>
)

export const List: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <Dots items={items} />
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[] }> = ({ items, ...section }) => (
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
  </Section>
)

/** Sections that open: a title and paragraphs, or a list. */
export const Details: React.FC<SectionProps & { items: { title: string; text?: string[]; list?: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="details">
      {items.map((i) => (
        <details key={i.title}>
          <summary>{i.title}</summary>
          <div className="stack">
            <Paragraphs text={i.text} />
            {i.list && <Dots items={i.list} />}
          </div>
        </details>
      ))}
    </div>
  </Section>
)

/** Something the clinic still has to supply. */
export const Placeholder: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="band">
    <div className="wrap">
      <div className="placeholder">
        <strong>De completat de clinică</strong>
        <Dots items={items} />
      </div>
    </div>
  </div>
)

export const Gallery: React.FC<SectionProps & { items: { image: Media; caption: string; crop?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {items.map((i) => (
        <li key={i.image.id}>
          <figure>
            <Picture crop={i.crop} media={i.image} />
            <figcaption>{i.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)
