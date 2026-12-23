import React from 'react'
import { Buttons, Gap, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Text beside a photo. */
export const Photo: React.FC<SectionProps & { image: Media; actions?: Action[] }> = ({ image, actions, id, title, text, tone }) => (
  <Section id={id} tone={tone}>
    <div className="split">
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <figure className="photo">
        <Picture media={image} />
        {image.caption && <figcaption>{image.caption}</figcaption>}
      </figure>
    </div>
  </Section>
)

type Column = { title: string; text?: string[]; items?: string[]; actions?: Action[] }

/** Two or three columns, each with a short list. */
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
                {c.items.map((i, n) => (
                  <li key={n}>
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

/** One group of services or facts: the title on the left, the text and the list on the right. */
export const Group: React.FC<SectionProps & { items?: string[]; after?: string[]; gap?: string }> = ({ id, title, text, items, after, gap }) => (
  <section className="group" id={id}>
    <div className="wrap">
      <h2>{title}</h2>
      <div className="stack">
        <Paragraphs text={text} />
        {items && (
          <ul className="dots">
            {items.map((i, n) => (
              <li key={n}>
                <Md>{i}</Md>
              </li>
            ))}
          </ul>
        )}
        <Paragraphs text={after} />
        {gap && (
          <p>
            <Gap>{gap}</Gap>
          </p>
        )}
      </div>
    </div>
  </section>
)

export const Links: React.FC<SectionProps & { items: string[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="rows">
      {items.map((i, n) => (
        <li key={n}>
          <Md>{i}</Md>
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

/** Photos no larger than their files: those published are 350 px wide. */
export const Gallery: React.FC<SectionProps & { images: Media[] }> = ({ images, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {images.map((m) => (
        <li key={m.id}>
          <figure>
            <Picture media={m} />
            {m.caption && <figcaption>{m.caption}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)
