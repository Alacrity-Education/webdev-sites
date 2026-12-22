import React from 'react'
import { A, Buttons, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Split: React.FC<{ title: string; text: string[]; image: Media; tone?: 'plain' | 'pale'; actions?: Action[] }> = ({
  title,
  text,
  image,
  tone,
  actions,
}) => (
  <Section tone={tone}>
    <div className="split">
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <Picture className="split-image" media={image} sizes="(min-width: 56rem) 36rem, 100vw" />
    </div>
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[]; source: string }> = ({ items, source, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{i.label}</dt>
          <dd>{i.text}</dd>
        </div>
      ))}
    </dl>
    <p className="source">
      <Md>{source}</Md>
    </p>
  </Section>
)

export const List: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="squares">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  </Section>
)

export const Related: React.FC<{ title: string; items: Action[] }> = ({ title, items }) => (
  <Section title={title}>
    <ul className="related">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>{i.label}</A>
        </li>
      ))}
    </ul>
  </Section>
)

/** Something the company still has to supply. */
export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <div className="wrap placeholder-wrap">
    <p className="placeholder">
      <strong>De completat:</strong> {text}
    </p>
  </div>
)
