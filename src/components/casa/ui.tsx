import Link from 'next/link'
import React from 'react'

import type { EventDoc, Img, LinkItem } from './content'
import { formatRange } from './dates'

/** Keeps "într-o", "10:00–17:00" and "nr. 2" on one line: browsers break after the hyphen or dash. */
export const nb = (s: string) =>
  s
    .replace(/(\p{L})-(?=\p{L})/gu, '$1-\u2060')
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
    .replace(/\bnr\. /g, 'nr.\u00a0')

/** "2–15 septembrie 2024". */
export const when = (e: Pick<EventDoc, 'start' | 'end'>) =>
  nb(formatRange(e.start, e.end)).replace(/(\d) (?=\p{L})/gu, '$1\u00a0')

export const Photo: React.FC<{
  image: Img
  sizes?: string
  eager?: boolean
  className?: string
  /** Shape (width / height) the photo is cropped to: a wider photo is drawn larger than its box. */
  crop?: number
}> = ({ image, sizes = '100vw', eager, className, crop }) => {
  const scale = crop ? Math.max(1, image.width / image.height / crop) : 1
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.url}
      srcSet={image.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
      sizes={
        image.variants &&
        sizes.replace(/(\d+)(vw|px)(?=,|$)/g, (_, n, unit) => Math.round(n * scale) + unit)
      }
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
}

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
          {m[1]}
        </A>
      ) : (
        nb(part)
      )
    })}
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
    {link.label}
  </A>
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
