import React from 'react'

import { A } from './client'
import type { Img, LinkItem } from './content'

export { A }

/** Keeps "într-o", "22–23 noiembrie", "200 lei" and "nr. 11" on one line. */
export const nb = (s: string) =>
  s
    .replace(/([\p{L}\d])-(?=[\p{L}\d])/gu, '$1-⁠')
    .replace(/(\d)–(?=\d)/g, '$1⁠–⁠')
    .replace(
      /(\d) (?=(?:de|lei|ani|puncte|membri|ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)(?!\p{L}))/gu,
      '$1 ',
    )
    .replace(/\b(0\d\d) (\d{3}) (\d\d) (\d\d)\b/g, '$1\u00a0$2\u00a0$3\u00a0$4')
    .replace(/(nr|art|Str|ora)\. (?=[\p{L}\d])/gu, '$1. ')

export const Photo: React.FC<{ image: Img; eager?: boolean }> = ({ image, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    width={image.width}
    height={image.height}
    alt={image.alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
    style={image.focus ? { objectPosition: image.focus } : undefined}
  />
)

/** Text from JSON; the only markup understood is [label](href) and **bold**. */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link)
        return (
          <A key={i} href={link[2]!}>
            {nb(link[1]!)}
          </A>
        )
      if (part.startsWith('**')) return <strong key={i}>{nb(part.slice(2, -2))}</strong>
      return nb(part)
    })}
  </>
)

/** A string is a paragraph, an array of strings is a list, { h } is a small heading. */
export type Piece = string | string[] | { h: string }
export const Pieces: React.FC<{ items?: Piece[] }> = ({ items }) =>
  items?.map((p, i) =>
    typeof p === 'string' ? (
      <p key={i}>
        <Rich text={p} />
      </p>
    ) : Array.isArray(p) ? (
      <List key={i} items={p} />
    ) : (
      <h3 key={i}>{nb(p.h)}</h3>
    ),
  )

export const List: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="list">
    {items.map((t) => (
      <li key={t}>
        <Rich text={t} />
      </li>
    ))}
  </ul>
)

/** Something the association has not published. Visible on purpose. */
export const Missing: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="missing">
      <strong>De completat:</strong>{' '}
      <Rich text={text} />
    </p>
  ) : null

export const Buttons: React.FC<{ links?: LinkItem[]; line?: boolean }> = ({ links, line }) =>
  links?.length ? (
    <p className="buttons">
      {links.map((l, i) => (
        <A key={l.href} href={l.href} className={line || i > 0 ? 'button button--line' : 'button'}>
          {l.label}
        </A>
      ))}
    </p>
  ) : null

export type Common = {
  id?: string
  tint?: boolean
  heading?: string
  lead?: string
  links?: LinkItem[]
  missing?: string
  /** Where the facts come from, in small type at the end. */
  source?: string
}

/** A page section: one padding value, one heading style. `tint` gives the light band. */
export const Section: React.FC<Common & { children?: React.ReactNode }> = (p) => (
  <section id={p.id} className={p.tint ? 'section section--tint' : 'section'}>
    <div className="wrap">
      {p.heading && <h2 className="heading">{nb(p.heading)}</h2>}
      {p.lead && (
        <p className="lead">
          <Rich text={p.lead} />
        </p>
      )}
      {p.children}
      <Missing text={p.missing} />
      {p.source && (
        <p className="source">
          <Rich text={p.source} />
        </p>
      )}
      <Buttons links={p.links} line />
    </div>
  </section>
)
