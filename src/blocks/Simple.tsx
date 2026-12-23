import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps & { actions?: Action[] }> = ({ actions, ...section }) => (
  <Section {...section}>
    <Buttons actions={actions} />
  </Section>
)

/** Text beside a photo. */
export const Photo: React.FC<SectionProps & { image: Media; actions?: Action[]; flip?: boolean }> = ({ image, actions, id, title, text, tone, flip }) => (
  <Section id={id} tone={tone}>
    <div className={`split${flip ? ' flip' : ''}`}>
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <Picture className="photo" media={image} sizes="(max-width: 56rem) 92vw, 35rem" />
    </div>
  </Section>
)

type Column = { title: string; text?: string[]; items?: string[]; actions?: Action[] }

/** Two or three columns under a rule, each with a short list. */
export const Columns: React.FC<SectionProps & { columns: Column[]; note?: string }> = ({ columns, note, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="columns" data-count={columns.length}>
        {columns.map((c) => (
          <li className="stack" key={c.title}>
            <H>{c.title}</H>
            <Paragraphs text={c.text} />
            {c.items && (
              <ul className="dots">
                {c.items.map((i) => (
                  <li key={i}>
                    <Md>{i}</Md>
                  </li>
                ))}
              </ul>
            )}
            <Buttons actions={c.actions} />
          </li>
        ))}
      </ul>
      {note && (
        <p className="after">
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}

export const Links: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="rows">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
  </Section>
)

/** Photos no larger than their files: most of those published are 200 px wide. */
export const Gallery: React.FC<SectionProps & { images: Media[]; size?: 'large' | 'medium' }> = ({ images, size, ...section }) => (
  <Section {...section}>
    <ul className={`gallery${size ? ` gallery-${size}` : ''}`}>
      {images.map((m) => (
        <li key={m.id}>
          <Picture media={m} sizes="(max-width: 46rem) 92vw, 36rem" />
        </li>
      ))}
    </ul>
  </Section>
)

/** Logos are shown at their published size, on white. */
export const Partners: React.FC<SectionProps & { items: { name: string; href?: string; label?: string; logo: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="partners">
      {items.map((p) => (
        <li key={p.name}>
          <Picture media={p.logo} />
          <h3>{p.name}</h3>
          {p.href && (
            <p>
              <Md>{`[${p.label}](${p.href})`}</Md>
            </p>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
