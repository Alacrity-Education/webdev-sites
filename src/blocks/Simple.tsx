import React from 'react'
import { A, Buttons, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps> = (section) => <Section {...section} />

/** Label and text in rows. */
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

/** The four steps, in order. */
export const Steps: React.FC<SectionProps & { items: string[]; image?: Media }> = ({ items, image, ...section }) => (
  <Section {...section} className="steps-band">
    <div className="steps-row">
      <ol className="steps">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ol>
      {image && <Picture media={image} />}
    </div>
  </Section>
)

/** The one card of this site: picture, name, a line of text; the whole card is the link. */
export type Card = { title: string; text?: string; href: string; image?: Media }
export const Cards: React.FC<SectionProps & { items: Card[]; size?: 'large' }> = ({ items, size, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className={size ? 'cards cards-large' : 'cards'} data-count={items.length}>
        {items.map((c) => (
          <li className="card" key={c.href}>
            {c.image && (
              <div className="card-picture">
                <Picture media={c.image} />
              </div>
            )}
            <div>
              <H>
                <A href={c.href}>{c.title}</A>
              </H>
              {c.text && <p>{c.text}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** Hearing aid types: small picture, the firm's text, the published model names, the model sheet. */
type Model = { id?: string; title: string; text?: string[]; image?: Media; models?: string; action: Action }
export const Models: React.FC<SectionProps & { items: Model[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="models">
        {items.map((m) => (
          <li id={m.id} key={m.title}>
            <div className="model-picture">{m.image && <Picture media={m.image} />}</div>
            <div className="stack">
              <H>{m.title}</H>
              <Paragraphs text={m.text} />
              {m.models && <p className="model-names">{m.models}</p>}
              <p>
                <A href={m.action.href}>{m.action.label}</A>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** Equipment: large picture beside the text and its documents. */
type Product = { id: string; title: string; text: string[]; image?: Media; links?: Action[] }
export const Products: React.FC<SectionProps & { items: Product[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="products">
        {items.map((p) => (
          <article id={p.id} key={p.id}>
            <div className="product-picture">{p.image && <Picture media={p.image} sizes="(min-width: 52rem) 26rem, 100vw" />}</div>
            <div className="stack">
              <H>{p.title}</H>
              <Paragraphs text={p.text} />
              {p.links && <Buttons actions={p.links} outlined />}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

/** Text beside a photograph. */
export const Photo: React.FC<SectionProps & { image: Media; items?: string[]; flip?: boolean }> = ({
  image, items, flip, title, text, actions, source, ...section
}) => (
  <Section {...section}>
    <div className="split" data-flip={flip || undefined}>
      <div className="stack">
        {title && <h2>{title}</h2>}
        <Paragraphs text={text} />
        {items && (
          <ul className="dots">
            {items.map((i) => (
              <li key={i}>
                <Md>{i}</Md>
              </li>
            ))}
          </ul>
        )}
        <Buttons actions={actions} outlined />
        {source && (
          <p className="source">
            <Md>{source}</Md>
          </p>
        )}
      </div>
      <Picture className="photo" media={image} sizes="(min-width: 60rem) 38rem, 100vw" />
    </div>
  </Section>
)
