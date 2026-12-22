import React from 'react'
import { A, Buttons, Md, Paragraphs } from '@/components/Md'
import { Photos } from '@/components/Photos'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Row = { label: string; text?: string; items?: string[] }

const Items: React.FC<{ items?: string[] }> = ({ items }) =>
  items ? (
    <ul className="dashes">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
  ) : null

/** A label and its text or list, one under the other. */
export const Facts: React.FC<SectionProps & { items: Row[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <Rows items={items} />
  </Section>
)

export const Rows: React.FC<{ items: Row[] }> = ({ items }) => (
  <dl className="rows">
    {items.map((i) => (
      <div key={i.label}>
        <dt>{i.label}</dt>
        <dd>
          {i.text && <Md>{i.text}</Md>}
          <Items items={i.items} />
        </dd>
      </div>
    ))}
  </dl>
)

/** Text beside a photo. */
export const Split: React.FC<SectionProps & { paragraphs?: string[]; items?: string[]; image: Media; actions?: Action[] }> = ({
  paragraphs,
  items,
  image,
  actions,
  title,
  ...section
}) => (
  <Section {...section}>
    <div className="split">
      <Picture media={image} />
      <div className="stack">
        {title && <h2 className="ruled">{title}</h2>}
        <Paragraphs text={paragraphs?.slice(0, 1)} />
        <Items items={items} />
        <Paragraphs text={paragraphs?.slice(1)} />
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

export const Gallery: React.FC<SectionProps & { images: Media[] }> = ({ images, ...section }) => (
  <Section {...section}>
    <Photos images={images} />
  </Section>
)

/** Photo cards. With `links`, a card leads to several pages; without, the whole card is one link. */
type Card = { title: string; text?: string; image: Media; href?: string; links?: Action[] }
export const Cards: React.FC<SectionProps & { items: Card[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="cards">
        {items.map((c) => (
          <li className={c.href ? 'card card-link' : 'card'} key={c.title}>
            <Picture media={c.image} />
            <H>{c.href ? <A href={c.href}>{c.title}</A> : c.title}</H>
            {c.text && <p>{c.text}</p>}
            {c.links && (
              <ul className="card-links">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** Short texts side by side, without photos. */
export const Columns: React.FC<SectionProps & { items: { title: string; text?: string; items?: string[] }[]; action?: Action }> = ({
  items,
  action,
  ...section
}) => (
  <Section {...section}>
    <ul className="columns" data-count={items.length}>
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          {i.text && (
            <p>
              <Md>{i.text}</Md>
            </p>
          )}
          <Items items={i.items} />
        </li>
      ))}
    </ul>
    {action && (
      <p className="more">
        <A href={action.href}>{action.label}</A>
      </p>
    )}
  </Section>
)

/** One machine: photos on the left, what the company writes about it on the right. */
export const Machine: React.FC<{ id: string; title: string; kind: string; images: Media[]; rows?: Row[]; items?: string[]; source: string }> = ({
  id,
  title,
  kind,
  images,
  rows,
  items,
  source,
}) => (
  <Section id={id} source={source} title={title}>
    <div className="split split-top">
      <div className="machine-photos">
        {images.map((m) => (
          <Picture key={m.id} media={m} />
        ))}
      </div>
      <div className="stack">
        <h3>{kind}</h3>
        <Items items={items} />
        {rows && <Rows items={rows} />}
      </div>
    </div>
  </Section>
)

export const Related: React.FC<{ title: string; items: Action[] }> = ({ title, items }) => (
  <Section title={title} tone="pale">
    <ul className="related">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>{i.label}</A>
        </li>
      ))}
    </ul>
  </Section>
)
