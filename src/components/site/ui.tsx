import Link from 'next/link'
import React from 'react'

import type { Img, LinkItem } from './content'

/** Keeps "într-o", "031 030 14 00", "4 septembrie" and "nr. 29" on one line. */
export const nb = (s: string) =>
  s
    // Longer compounds may break after the hyphen: a glued one is cut inside a word in narrow cards.
    .replace(/[\p{L}\d]+(?:-[\p{L}\d]+)+/gu, (m) => (m.length > 20 ? m : m.replace(/-/g, '-\u2060')))
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
    .replace(
      /(\d) (?=(?:de|lei|euro|chf|usd|ani|luni|ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)(?!\p{L}))/giu,
      '$1 ',
    )
    .replace(/\b0\d{2,3} \d{2,3} \d{2,3}(?: \d{2})?\b/g, (m) => m.replace(/ /g, '\u00a0'))
    .replace(/(nr|bl|ap|et|sc|art)\. (?=[\p{L}\d])/gu, '$1. ')

export const Photo: React.FC<{ image: Img; eager?: boolean; className?: string; sizes?: string }> = ({
  image,
  eager,
  className,
  sizes = '(min-width: 900px) 50vw, 100vw',
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    srcSet={image.variants?.length ? image.variants.map((v) => `${v.url} ${v.width}w`).join(', ') : undefined}
    sizes={image.variants?.length ? sizes : undefined}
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
export type Piece = string | string[] | { h: string } | { quote: string }
export const Pieces: React.FC<{ items?: Piece[] }> = ({ items }) =>
  items?.map((p, i) =>
    typeof p === 'string' ? (
      <p key={i}>
        <Rich text={p} />
      </p>
    ) : Array.isArray(p) ? (
      <List key={i} items={p} />
    ) : 'h' in p ? (
      <h3 key={i}>{nb(p.h)}</h3>
    ) : (
      <blockquote key={i}>
        <Rich text={p.quote} />
      </blockquote>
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

/** Something the Chamber has not published. Visible on purpose. */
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

/** An e-mail link that breaks before the @ when it has to. */
export const Mail: React.FC<{ to: string }> = ({ to }) => {
  const [user, host] = to.split('@')
  return (
    <a href={`mailto:${to}`}>
      {user}
      <wbr />@{host}
    </a>
  )
}
