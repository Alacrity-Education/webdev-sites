import Link from 'next/link'
import React from 'react'
import type { Img, LinkItem } from './types'

/** Image with an 800 px copy, when its record in content/media has sizes.small. */
export const Picture: React.FC<{
  image: Img
  sizes?: string
  className?: string
  eager?: boolean
  alt?: string
}> = ({ image, sizes = '100vw', className, eager, alt }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    srcSet={
      image.sizes?.small ? `${image.sizes.small.url} 800w, ${image.url} ${image.width}w` : undefined
    }
    sizes={image.sizes?.small ? sizes : undefined}
    width={image.width}
    height={image.height}
    alt={alt ?? image.alt}
    className={className}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
  />
)

export const isExternal = (href: string) => /^https?:/.test(href)

export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({
  href,
  className,
  children,
}) =>
  /^(https?:|tel:|mailto:|#)/.test(href) ? (
    <a href={href} className={className}>
      {children}
      {isExternal(href) && (
        <>
          <span aria-hidden="true">{'\u00a0'}↗</span>
          <span className="sr-only"> (pe alt site)</span>
        </>
      )}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  )

/** Keeps phone numbers, 09:00–17:00, XV–XVI and XIX-lea on one line, with word joiners around the dash. */
export const keepRanges = (t: string) =>
  t
    .replace(/([\dIVX])–(?=[\dIVX])/g, '$1\u2060–\u2060')
    .replace(/([IVX])-(?=lea)/g, '$1\u2060-\u2060')
    .replace(/(\d{4}) (\d{3}) (\d{3})/g, '$1\u00a0$2\u00a0$3')

/** Inline marks allowed in content strings: **bold**, *italic*, [text](address). */
export const Inline: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
      if (part.startsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link)
        return (
          <A key={i} href={link[2]!}>
            {link[1]}
          </A>
        )
      return keepRanges(part)
    })}
  </>
)

/** A paragraph, or a small heading when the string starts with "## ". */
export const Paragraphs: React.FC<{ body: string[] }> = ({ body }) => (
  <>
    {body.map((p, i) =>
      p.startsWith('## ') ? (
        <h3 key={i}>{p.slice(3)}</h3>
      ) : (
        <p key={i}>
          <Inline text={p} />
        </p>
      ),
    )}
  </>
)

export const Actions: React.FC<{ links?: LinkItem[] }> = ({ links }) =>
  links?.length ? (
    <ul className="actions">
      {links.map((l) => (
        <li key={l.href + l.label}>
          <A href={l.href} className="more">
            {l.label}
          </A>
        </li>
      ))}
    </ul>
  ) : null

/** The one card of the site: events, exhibitions, collections, workshops and places. */
export const Card: React.FC<{
  title: string
  href?: string
  label?: React.ReactNode
  text?: string
  image?: Img
  children?: React.ReactNode
}> = ({ title, href, label, text, image, children }) => (
  <li className={`card${image ? ' has-image' : ''}`}>
    {image && <Picture image={image} alt="" sizes="(min-width: 640px) 33vw, 40vw" />}
    <div>
      {label && <p className="card-label">{label}</p>}
      <h3>{href ? <A href={href}>{title}</A> : title}</h3>
      {text && <p>{text}</p>}
      {children}
    </div>
  </li>
)

/** The motif: the plan of the Potaissa fort, with its four gates, main streets and headquarters. */
export const FortPlan = () => (
  <svg
    className="fort-plan"
    viewBox="0 0 88 64"
    width="88"
    height="64"
    fill="none"
    stroke="currentColor"
    aria-hidden="true"
  >
    <path
      strokeWidth="3"
      d="M2 27V12A10 10 0 0 1 12 2H48M58 2H76A10 10 0 0 1 86 12V27M86 37V52A10 10 0 0 1 76 62H58M48 62H12A10 10 0 0 1 2 52V37"
    />
    <path strokeWidth="1.5" d="M53 5V59M53 32H83" />
    <path strokeWidth="2" d="M26 21H46V43H26Z" />
  </svg>
)
