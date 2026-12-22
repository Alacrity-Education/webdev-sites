import Link from 'next/link'
import React from 'react'
import type { Img, LinkItem } from './types'

/** Photo linked from the museum's website, with its smaller copies when they exist. */
export const Picture: React.FC<{ image: Img; sizes?: string; eager?: boolean; alt?: string }> = ({
  image,
  sizes = '100vw',
  eager,
  alt,
}) => {
  const set = [...new Map([...(image.variants ?? []), image].map((v) => [v.url, v.width])).entries()]
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.url}
      srcSet={set.length > 1 ? set.map(([url, w]) => `${url} ${w}w`).join(', ') : undefined}
      sizes={set.length > 1 ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={alt ?? image.alt}
      style={image.focus ? { objectPosition: image.focus } : undefined}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}

export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({
  href,
  className,
  children,
}) =>
  /^(https?:|tel:|mailto:|#)/.test(href) ? (
    <a href={href} className={className}>
      {children}
      {/^https?:/.test(href) && (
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

/** Keeps ranges, prices, phone numbers and "într-o" on one line. */
export const keep = (t: string) =>
  t
    .replace(/([\dIVX])–(?=[\dIVX])/g, '$1\u2060–\u2060')
    .replace(/(\p{L})-(?=\p{L})/gu, '$1\u2060-\u2060')
    .replace(/(\d) (lei|m|km|cm)\b/g, '$1\u00a0$2')
    .replace(/\bnr\. (\d)/g, 'nr.\u00a0$1')

/** Marks allowed in content strings: **bold** and [text](address). */
export const Inline: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{keep(part.slice(2, -2))}</strong>
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link)
        return (
          <A key={i} href={link[2]!}>
            {link[1]}
          </A>
        )
      return keep(part)
    })}
  </>
)

/** Each string is a paragraph, a heading ("## ") or, for runs of "- ", a list. */
export const Paragraphs: React.FC<{ body: string[]; level?: 'h2' | 'h3' }> = ({ body, level = 'h2' }) => {
  const out: React.ReactNode[] = []
  for (let i = 0; i < body.length; i++) {
    const p = body[i]!
    if (p.startsWith('## ')) out.push(React.createElement(level, { key: i }, keep(p.slice(3))))
    else if (p.startsWith('- ')) {
      const items = [p]
      while (body[i + 1]?.startsWith('- ')) items.push(body[++i]!)
      out.push(
        <ul key={i} className="bullets">
          {items.map((t) => (
            <li key={t}>
              <Inline text={t.slice(2)} />
            </li>
          ))}
        </ul>,
      )
    } else
      out.push(
        <p key={i}>
          <Inline text={p} />
        </p>,
      )
  }
  return <>{out}</>
}

export const Actions: React.FC<{ links?: LinkItem[] }> = ({ links }) =>
  links?.length ? (
    <ul className="actions">
      {links.map((l) => (
        <li key={l.href + l.label}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  ) : null

export const Missing: React.FC<{ text: string }> = ({ text }) => (
  <p className="todo">
    <strong>De completat de muzeu:</strong> <Inline text={text} />
  </p>
)

export const Tel: React.FC<{ n: string }> = ({ n }) => (
  <a href={`tel:+4${n.replace(/\D/g, '')}`} className="nowrap">
    {n}
  </a>
)

/** The façade's vertical fins, the one motif of the site. */
export const Fins: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`fins ${className}`} aria-hidden="true" />
)

/** Photo of a section, or the fins and a note where the museum publishes none. */
export const SectionPhoto: React.FC<{ image: Img | null; sizes: string; eager?: boolean; alt?: string }> = ({
  image,
  ...rest
}) =>
  image ? (
    <Picture image={image} {...rest} />
  ) : (
    <span className="no-photo">
      <Fins />
      <span>Fotografie de completat de muzeu</span>
    </span>
  )
