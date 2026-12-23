import Link from 'next/link'
import React from 'react'
import { A, Buttons, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Split: React.FC<{ id?: string; title: string; text: string[]; image: Media; tone?: SectionProps['tone']; actions?: Action[] }> = ({ id, title, text, image, tone, actions }) => (
  <Section id={id} tone={tone}>
    <div className="split">
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <Picture className="split-image" media={image} />
    </div>
  </Section>
)

export const Text: React.FC<{ id?: string; title?: string; text: string[]; tone?: SectionProps['tone']; missing?: string; actions?: Action[] }> = ({ id, title, text, tone, missing, actions }) => (
  <Section id={id} tone={tone}>
    <div className="stack narrow">
      {title && <h2>{title}</h2>}
      <Paragraphs text={text} />
      <Buttons actions={actions} />
      {missing && <Missing text={missing} />}
    </div>
  </Section>
)

export const Steps: React.FC<SectionProps & { items: { title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>
            <Md>{s.text}</Md>
          </p>
        </li>
      ))}
    </ol>
  </Section>
)

/** A few models as photos, all leading to the same page. */
export const Picks: React.FC<SectionProps & { items: { label: string; image: Media }[]; more: Action }> = ({ items, more, ...section }) => (
  <Section {...section}>
    <ul className="picks">
      {items.map((i) => (
        <li key={i.label}>
          <Link href={more.href}>
            <Picture media={i.image} />
            {i.label}
          </Link>
        </li>
      ))}
    </ul>
    <p className="more">
      <A href={more.href}>{more.label}</A>
    </p>
  </Section>
)

/** Something the company still has to supply. */
export const Missing: React.FC<{ text: string }> = ({ text }) => (
  <p className="placeholder">
    <strong>De completat:</strong> <Md>{text}</Md>
  </p>
)
