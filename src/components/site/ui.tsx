import Link from 'next/link'
import React from 'react'

import type { Img, LinkItem, Text } from './content'

const MONTHS =
  'ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie'

/** Keeps "într-o", "2–3 septembrie", "Str. 1 Decembrie", "nr. 62" and "1.000 lei" on one line. */
export const nb = (s: string) =>
  s
    .replace(/(\p{L})-(?=\p{L})/gu, '$1-\u2060')
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
    .replace(new RegExp(`(\\d) (?=(?:${MONTHS}|lei|MB)(?!\\p{L}))`, 'giu'), '$1\u00a0')
    .replace(/(?<!\p{L})(nr\.|str\.|ISSN|a) (?=\d|[IVXL]+-)/giu, '$1\u00a0')

const day = new Intl.DateTimeFormat('ro-RO', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})
/** "2026-09-20" -> "20 septembrie 2026". */
export const formatDate = (ymd: string) => day.format(new Date(`${ymd}T00:00:00Z`))

/** "0372.727.259" -> "tel:+40372727259". */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`

export const Photo: React.FC<{
  image: Img
  sizes?: string
  eager?: boolean
  className?: string
}> = ({ image, sizes = '100vw', eager, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    srcSet={image.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    sizes={image.variants && sizes}
    width={image.width}
    height={image.height}
    alt={image.alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
    className={className}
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

/** Text from JSON; the only markup understood is [label](href). */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
      const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      return m ? (
        <A key={i} href={m[2]!}>
          {nb(m[1]!)}
        </A>
      ) : (
        nb(part)
      )
    })}
  </>
)

export const Paragraphs: React.FC<{ text: Text }> = ({ text }) => (
  <>
    {text.map((p, i) =>
      Array.isArray(p) ? (
        <ul key={i} className="list">
          {p.map((l) => (
            <li key={l}>
              <Rich text={l} />
            </li>
          ))}
        </ul>
      ) : p.startsWith('## ') ? (
        <h2 key={i}>{nb(p.slice(3))}</h2>
      ) : (
        <p key={i}>
          <Rich text={p} />
        </p>
      ),
    )}
  </>
)

/** Something the institution has not published. Visible on purpose. */
export const Missing: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="missing">
      <strong>De completat:</strong> {nb(text)}
    </p>
  ) : null

export const Button: React.FC<{ link: LinkItem; line?: boolean }> = ({ link, line }) => (
  <A href={link.href} className={line ? 'button button--line' : 'button'}>
    {nb(link.label)}
  </A>
)

/** One petal of the logo, in the colour the logo gives to that art. */
export type Art = 'litere' | 'dans' | 'teatru' | 'muzica' | 'ateliere'
export const Petal: React.FC<{ art: Art }> = ({ art }) => (
  <svg className={`petal petal--${art}`} viewBox="0 0 20 32" width="20" height="32" aria-hidden="true">
    <path d="M10 0l10 12.5L10 32 0 12.5z" fill="currentColor" />
  </svg>
)

export type Common = { id?: string; tint?: boolean; heading?: string; lead?: string }

/** A page section: one padding value, one heading style. `tint` gives the light band. */
export const Section: React.FC<
  Common & { link?: LinkItem; missing?: string; children?: React.ReactNode }
> = ({ id, tint, heading, lead, link, missing, children }) => (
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
      {link && (
        <p className="more">
          <Button link={link} line />
        </p>
      )}
    </div>
  </section>
)
