import Link from 'next/link'
import React from 'react'
import type { Img, LinkItem } from './types'

/** A photograph from content/media, in the widths that add-photos.mjs made. */
export const Picture: React.FC<{
  image: Img
  sizes?: string
  eager?: boolean
  alt?: string
}> = ({ image, sizes = '100vw', eager, alt }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    srcSet={
      image.variants && image.variants.length > 1
        ? image.variants.map((v) => `${v.url} ${v.width}w`).join(', ')
        : undefined
    }
    sizes={image.variants && image.variants.length > 1 ? sizes : undefined}
    width={image.width}
    height={image.height}
    alt={alt ?? image.alt}
    style={
      image.focus || image.focusPhone
        ? ({
            objectPosition: image.focus,
            '--focus-phone': image.focusPhone ?? image.focus,
          } as React.CSSProperties)
        : undefined
    }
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

/** Keeps 1921–1926, XV–XVI, XIX-lea and „într-o” on one line, with word joiners around the dash. */
export const keepRanges = (t: string) =>
  t
    .replace(/([\dIVX])–(?=[\dIVX])/g, '$1\u2060–\u2060')
    .replace(/([\p{L}])-(?=\p{L})/gu, '$1\u2060-\u2060')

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

/** The one card of the site: buildings, collections, events, exhibitions. */
export const Card: React.FC<{
  title: string
  href?: string
  label?: React.ReactNode
  text?: string
  image?: Img
}> = ({ title, href, label, text, image }) => (
  <li className={`card${image ? ' has-image' : ''}`}>
    {image && <Picture image={image} alt="" sizes="(min-width: 640px) 24rem, 8rem" />}
    <div>
      {label && <p className="card-label">{label}</p>}
      <h3>{href ? <A href={href}>{title}</A> : title}</h3>
      {text && <p>{keepRanges(text)}</p>}
    </div>
  </li>
)

/** The motif: the five arches of the Castle's loggia. */
export const Arcade = () => (
  <svg className="arcade" viewBox="0 0 150 36" width="150" height="36" aria-hidden="true">
    <path
      fill="currentColor"
      d={[0, 1, 2, 3, 4].map((i) => `M${i * 31} 36V13a13 13 0 0 1 26 0V36Z`).join('')}
    />
  </svg>
)
