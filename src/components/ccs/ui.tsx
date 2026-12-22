import Link from 'next/link'
import React from 'react'

import type { Club, EventDoc, Img, LinkItem } from './content'
import { GLYPHS, type GlyphName } from './glyphs'

/** A drawing from the CCS logo. Decorative: always sits next to a text label. */
export const Glyph: React.FC<{ name: GlyphName; className?: string }> = ({ name, className }) => (
  <svg
    className={className}
    viewBox={`0 0 ${GLYPHS[name].join(' ')}`}
    aria-hidden="true"
    focusable="false"
  >
    <use href={`/ccs.svg#${name}`} />
  </svg>
)

/** Image with the smaller copies made by tools/add-image.mjs in its srcset. */
export const Photo: React.FC<{
  image: Img
  sizes?: string
  eager?: boolean
  className?: string
  focus?: string
  /** Shape (width / height) CSS crops the photo to: a wider photo is drawn larger than its box. */
  crop?: number
}> = ({ image, sizes = '100vw', eager, className, focus, crop }) => {
  const scale = crop ? Math.max(1, image.width / image.height / crop) : 1
  const set = [...Object.values(image.sizes ?? {}), image]
    .map((s) => `${s.url} ${s.width}w`)
    .join(', ')
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.url}
      srcSet={set}
      sizes={sizes.replace(/(\d+)(vw|px)(?=,|$)/g, (_, n, unit) => Math.round(n * scale) + unit)}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={className}
      style={focus ? { objectPosition: focus } : undefined}
    />
  )
}

const isInternal = (href: string) => href.startsWith('/') || href.startsWith('#')

/** Internal links go through next/link; links to other sites carry an arrow. */
export const A: React.FC<
  { href: string; children: React.ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>
> = ({ href, children, ...rest }) =>
  isInternal(href) ? (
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

/** Paragraph text from JSON; the only markup understood is [label](href). */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
      const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      return m ? (
        <A key={i} href={m[2]!}>
          {m[1]}
        </A>
      ) : (
        part
      )
    })}
  </>
)

/** Something the institution has not published. Visible on purpose. */
export const Missing: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="missing">
    <strong>De completat</strong> <span>{children}</span>
  </p>
)

/** A photo, or a drawing from the logo on blue where no usable photo is published. */
export const Picture: React.FC<{
  image?: Img | null
  glyph: GlyphName
  sizes?: string
  eager?: boolean
}> = ({ image, glyph, sizes, eager }) =>
  image ? (
    <Photo image={image} sizes={sizes} eager={eager} crop={3 / 2} />
  ) : (
    <div className="tile">
      <Glyph name={glyph} />
    </div>
  )

/** The one card of this site: picture, title, one line of details, text. */
export const Card: React.FC<{
  id?: string
  title: string
  href?: string
  meta?: React.ReactNode
  picture?: React.ReactNode
  /** Heading level under the section it sits in. */
  as?: 'h2' | 'h3'
  className?: string
  children?: React.ReactNode
}> = ({ id, title, href, meta, picture, as: H = 'h3', className = '', children }) => (
  <li id={id} className={`card ${className}`}>
    {picture && <div className="card__picture">{picture}</div>}
    <div className="card__text">
      <H>{href ? <A href={href}>{title}</A> : title}</H>
      {meta && <p className="card__meta">{meta}</p>}
      {children}
    </div>
  </li>
)

const CARD_SIZES = '(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 410px'

export const ClubCard: React.FC<{ club: Club; as?: 'h2' | 'h3'; short?: boolean }> = ({
  club,
  as,
  short,
}) => (
  <Card
    title={club.name}
    href={`/cluburi/${club.slug}`}
    meta={club.kind + (club.since && !short ? `, din ${club.since}` : '')}
    picture={<Picture image={club.image} glyph={club.glyph} sizes={CARD_SIZES} />}
    as={as}
  >
    {!short && <p>{club.short}</p>}
  </Card>
)

/** `full` is the entry on the events page, with its source; elsewhere the card links there. */
export const EventCard: React.FC<{ event: EventDoc; full?: boolean }> = ({ event: e, full }) => (
  <Card
    id={full ? e.slug : undefined}
    title={e.title}
    href={full ? undefined : `/evenimente#${e.slug}`}
    meta={<time dateTime={e.start}>{e.dateText}</time>}
    picture={<Picture image={e.image} glyph={e.glyph ?? 'masca'} sizes={CARD_SIZES} />}
    className="card--poster"
  >
    <p>{e.place}</p>
    {full && (
      <>
        <p>{e.summary}</p>
        {e.note && <p className="small">{e.note}</p>}
        <ul className="card__links">
          {e.clubs.map((c) => (
            <li key={c.slug}>
              <A href={`/cluburi/${c.slug}`}>{c.name}</A>
            </li>
          ))}
          <li>
            <A href={e.source}>Anunțul oficial</A>
          </li>
        </ul>
      </>
    )}
  </Card>
)

/** A page section: one padding value, one heading style. `tint` gives the light band. */
export const Section: React.FC<{
  heading?: string
  lead?: string
  id?: string
  tint?: boolean
  link?: LinkItem
  children?: React.ReactNode
}> = ({ heading, lead, id, tint, link, children }) => (
  <section id={id} className={tint ? 'section section--tint' : 'section'}>
    <div className="wrap">
      {heading && <h2 className="heading">{heading}</h2>}
      {lead && (
        <p className="lead">
          <Rich text={lead} />
        </p>
      )}
      {children}
      {link && (
        <p className="more">
          <A href={link.href} className="button button--line">
            {link.label}
          </A>
        </p>
      )}
    </div>
  </section>
)
