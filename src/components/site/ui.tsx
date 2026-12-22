import Link from 'next/link'
import React from 'react'

import type { Img, LinkItem } from './content'

/** Keeps "într-o", "485 m²", "nr. 5", "0745 324 698" and "17 septembrie" on one line. */
export const nb = (s: string) =>
  s
    .replace(/(\p{L}+)-(?=(\p{L}+))/gu, (m, a: string, b: string) => (a.length < 4 || b.length < 4 ? `${m}\u2060` : m))
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
    .replace(/(0\d{3}) (\d{3}) (\d{3})/g, '$1\u00a0$2\u00a0$3')
    .replace(/nr\. (?=\d)/g, 'nr.\u00a0')
    .replace(
      /(\d) (?=(?:de|m|martie|iunie|ani|săli|zile|septembrie|noiembrie|decembrie|februarie)(?!\p{L}))/giu,
      '$1\u00a0',
    )

export const Photo: React.FC<{ image: Img; eager?: boolean; sizes?: string }> = ({
  image,
  eager,
  sizes = '(min-width: 860px) 600px, 100vw',
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    srcSet={image.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    sizes={sizes}
    width={image.width}
    height={image.height}
    alt={image.alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
    style={image.focus ? { objectPosition: image.focus } : undefined}
  />
)

/** Internal links go through next/link; links to other sites carry an arrow. */
export const A: React.FC<
  { href: string; children: React.ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>
> = ({ href, children, ...rest }) =>
  href.startsWith('/') || href.startsWith('#') ? (
    <Link href={href} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={href} rel={href.startsWith('http') ? 'noopener' : undefined} {...rest}>
      {children}
      {href.startsWith('http') && (
        <>
          <span aria-hidden="true">&nbsp;↗</span>
          <span className="sr-only"> (pe alt site)</span>
        </>
      )}
    </a>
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
      <ul key={i} className={p.length > 9 ? 'list list--long' : 'list'}>
        {p.map((t) => (
          <li key={t}>
            <Rich text={t} />
          </li>
        ))}
      </ul>
    ) : (
      <h3 key={i}>{nb(p.h)}</h3>
    ),
  )

/** An e-mail link that, if it must break, breaks before the @. */
export const Email: React.FC<{ address: string }> = ({ address }) => {
  const [user, host] = address.split('@')
  return (
    <a href={`mailto:${address}`}>
      {user}
      <wbr />@{host}
    </a>
  )
}

/** Something the official site does not give. Visible on purpose. */
export const Missing: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="missing">
      <strong>De completat:</strong> <Rich text={text} />
    </p>
  ) : null

export const Buttons: React.FC<{ links?: LinkItem[]; line?: boolean }> = ({ links, line }) =>
  links?.length ? (
    <p className="buttons">
      {links.map((l, i) => (
        <A key={l.href} href={l.href} className={line || i > 0 ? 'button button--line' : 'button'}>
          {nb(l.label)}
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
}

/** A page section: one padding value, one heading style. `tint` gives the light band. */
export const Section: React.FC<Common & { children?: React.ReactNode }> = ({
  id,
  tint,
  heading,
  lead,
  links,
  missing,
  children,
}) => (
  <section id={id} className={tint ? 'section section--tint' : 'section'}>
    <div className="wrap">
      {heading && <h2 className="heading">{nb(heading)}</h2>}
      {lead && (
        <p className="lead">
          <Rich text={lead} />
        </p>
      )}
      {children}
      <Missing text={missing} />
      <Buttons links={links} line />
    </div>
  </section>
)
