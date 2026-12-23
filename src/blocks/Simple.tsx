import React from 'react'
import type { Action, Media } from '@/types'
import { Body } from '@/components/Body'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'

type Basic = { title?: string; text?: string[]; actions?: Action[] }

export const Text: React.FC<Basic> = ({ title, text, actions }) => (
  <div className="stack">
    {title && <h2>{joined(title)}</h2>}
    <Paragraphs text={text} />
    <Buttons actions={actions} />
  </div>
)

export const Dots: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="dots">
    {items.map((x) => (
      <li key={x}>
        <Md>{x}</Md>
      </li>
    ))}
  </ul>
)

/** A list beside its title. */
export const List: React.FC<Basic & { items: string[] }> = ({ items, ...basic }) => (
  <div className="split split-top">
    <Text {...basic} />
    <Dots items={items} />
  </div>
)

/** Up to three large figures beside the text. */
export const Facts: React.FC<Basic & { items: { big: string; text: string }[] }> = ({ items, ...basic }) => (
  <div className="split">
    <Text {...basic} />
    <dl className="facts">
      {items.map((x) => (
        <div key={x.big}>
          <dt>{x.big}</dt>
          <dd>{x.text}</dd>
        </div>
      ))}
    </dl>
  </div>
)

/** Photo and text side by side. `quote` sets the text as the clinic's own words, with the name under it. */
export const Split: React.FC<Basic & { image: Media; items?: string[]; quote?: string; flip?: boolean }> = ({ image, items, quote, flip, ...basic }) => (
  <div className="split" data-flip={flip || undefined}>
    <div className="stack">
      {quote ? (
        <>
          <h2>{joined(basic.title!)}</h2>
          <blockquote className="stack">
            <Paragraphs text={basic.text} />
          </blockquote>
          <p className="signed">{quote}</p>
        </>
      ) : (
        <>
          <h2>{joined(basic.title!)}</h2>
          <Paragraphs text={basic.text} />
          {items && <Dots items={items} />}
          <Buttons actions={basic.actions} />
        </>
      )}
    </div>
    <Picture className="photo" media={image} sizes="(min-width: 56rem) 36rem, 92vw" />
  </div>
)

export const Cards: React.FC<{ title?: string; items: { title: string; text: string; image: Media; action: Action }[] }> = ({ title, items }) => (
  <>
    {title && <h2>{title}</h2>}
    <div className="cards">
      {items.map((c) => (
        <article className="card" key={c.title}>
          <Picture media={c.image} sizes="(min-width: 52rem) 36rem, 92vw" />
          <div className="stack">
            <h3>{c.title}</h3>
            <p>{joined(c.text)}</p>
            <Buttons actions={[c.action]} />
          </div>
        </article>
      ))}
    </div>
  </>
)

export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <p className="placeholder">
    <strong>De completat:</strong> {joined(text)}
  </p>
)

/** An official notice, copied word for word. */
export const Notice: React.FC<Basic & { date?: string; image?: Media }> = ({ title, date, text, image, actions }) => (
  <article className="stack notice">
    {image && <Picture className="logos" media={image} sizes="(min-width: 50rem) 46rem, 92vw" />}
    <h2>{title}</h2>
    {date && <p className="muted">{date}</p>}
    <Body lines={text!} />
    <Buttons actions={actions} />
  </article>
)
