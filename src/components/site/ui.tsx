import React from 'react'

import { A, T } from './client'
import type { Img, LinkItem } from './content'

export { A, T }

/** Keeps "Cluj-Napoca", "23–25 septembrie", "324 lei" and "nr. 29" on one line. */
export const nb = (s: string) =>
  s
    .replace(/([\p{L}\d])-(?=[\p{L}\d])/gu, '$1-⁠')
    .replace(/(\d)–(?=\d)/g, '$1⁠–⁠')
    .replace(
      /(\d) (?=(?:de|lei|ani|țări|apariții|filiale|branches|countries|ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie|January|February|March|April|May|June|July|August|September|October|November|December)(?!\p{L}))/gu,
      '$1 ',
    )
    .replace(/021 316 13 2(\d)/g, '021 316 13 2$1')
    .replace(/(nr|bl|ap|et|sc|art|Str|Bd|no)\. (?=[\p{L}\d])/gu, '$1. ')

export const Photo: React.FC<{ image: Img; eager?: boolean; lang?: string }> = ({ image, eager, lang }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    width={image.width}
    height={image.height}
    alt={lang === 'en' && image.altEn ? image.altEn : image.alt}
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
      <strong>
        <T ro="De completat:" en="To be completed:" />
      </strong>{' '}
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
  lang?: string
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
