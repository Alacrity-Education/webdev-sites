import Link from 'next/link'
import React from 'react'
import type { Img, LinkItem } from './types'

/** Image with an 800 px copy, when its record in content/media has sizes.small. */
export const Picture: React.FC<{ image: Img; sizes?: string; className?: string; eager?: boolean; alt?: string }> = ({
  image,
  sizes = '100vw',
  className,
  eager,
  alt,
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    srcSet={image.sizes?.small ? `${image.sizes.small.url} 800w, ${image.url} ${image.width}w` : undefined}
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

export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, className, children }) =>
  /^(https?:|tel:|mailto:|#)/.test(href) ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  )

/** Keeps 09:00–17:00, XV–XVI and XIX-lea on one line, with word joiners around the dash. */
export const keepRanges = (t: string) =>
  t.replace(/([\dIVX])–(?=[\dIVX])/g, '$1\u2060–\u2060').replace(/([IVX])-(?=lea)/g, '$1\u2060-\u2060')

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
