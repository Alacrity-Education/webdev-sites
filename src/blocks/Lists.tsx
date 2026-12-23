import React from 'react'
import { Md, Paragraphs } from '@/components/Md'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Items<T> = SectionProps & { items: T[] }

/** Items hanging from one line, like a branch of the flow chart. */
export const List: React.FC<Items<string>> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="branch prose-width">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
  </Section>
)

/** Two or three texts side by side, each with its own heading. */
export const Columns: React.FC<Items<{ label: string; text: string[] }>> = ({ items, ...section }) => (
  <Section {...section} wide>
    <ul className="columns">
      {items.map((i) => (
        <li className="stack" key={i.label}>
          <h3>{i.label}</h3>
          <Paragraphs text={i.text} />
        </li>
      ))}
    </ul>
  </Section>
)

/** The firm's principles, in large type. */
export const Principles: React.FC<Items<string>> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="principles">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
  </Section>
)

/** The public notice of an EU-funded project: the firm's own picture and its text, word for word. */
export const Notice: React.FC<SectionProps & { image: Media; lines: string[] }> = ({ image, lines, ...section }) => (
  <Section {...section} wide>
    <div className="notice">
      <img alt={image.alt} height={image.height} loading="lazy" src={image.url} width={image.width} />
      <div className="stack">
        <Paragraphs text={lines} />
      </div>
    </div>
  </Section>
)
