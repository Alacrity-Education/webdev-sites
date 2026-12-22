import Link from 'next/link'
import React from 'react'
import type { Img, LinkItem } from './types'

/** Photo linked from the museum's website, with its smaller copies there when they exist. */
export const Picture: React.FC<{ image: Img; sizes?: string; eager?: boolean; alt?: string }> = ({
  image,
  sizes = '100vw',
  eager,
  alt,
}) => {
  const set = [...(image.variants ?? []), { url: image.url, width: image.width }]
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.url}
      srcSet={set.length > 1 ? set.map((v) => `${v.url} ${v.width}w`).join(', ') : undefined}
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
          <span aria-hidden="true">{' '}↗</span>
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
    .replace(/([\dIVX])–(?=[\dIVX])/g, '$1⁠–⁠')
    .replace(/(\p{L})-(?=\p{L})/gu, '$1⁠-⁠')
    .replace(/(\d{4}) (\d{6})/g, '$1 $2')
    .replace(/(\d) (lei|m|km|euro)\b/g, '$1 $2')
    .replace(/(duminică,) (?=\d)/g, '$1\u00a0')
    .replace(/\bnr\. (\d)/g, 'nr. $1')

/** Marks allowed in content strings: **bold** and [text](address). */
export const Inline: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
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

/** A paragraph, a heading ("## ") or a quotation ("> "). */
export const Paragraphs: React.FC<{ body: string[]; level?: 'h2' | 'h3' }> = ({ body, level = 'h2' }) => (
  <>
    {body.map((p, i) => {
      if (p.startsWith('## ')) return React.createElement(level, { key: i }, keep(p.slice(3)))
      if (p.startsWith('> '))
        return (
          <blockquote key={i}>
            <p>„{keep(p.slice(2))}”</p>
            <footer>George Enescu</footer>
          </blockquote>
        )
      return (
        <p key={i}>
          <Inline text={p} />
        </p>
      )
    })}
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

export const Missing: React.FC<{ text: string }> = ({ text }) => (
  <p className="todo">
    <strong>De completat de muzeu:</strong> <Inline text={text} />
  </p>
)

export const mapHref = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
export const telHref = (p: string) => `tel:+4${p.replace(/\s/g, '')}`
export const Tel: React.FC<{ n: string }> = ({ n }) => (
  <a href={telHref(n)} className="nowrap">
    {n}
  </a>
)

/** The one card of the site: museums, events and galleries. */
export const Card: React.FC<{
  title: string
  href: string
  label?: React.ReactNode
  text?: string
  image?: Img | null
  level?: 'h2' | 'h3'
  children?: React.ReactNode
}> = ({ title, href, label, text, image, level = 'h3', children }) => (
  <li className="card">
    <div className="card-photo">
      {image ? (
        <Picture image={image} alt="" sizes="(min-width: 960px) 24rem, (min-width: 640px) 50vw, 100vw" />
      ) : (
        <span className="building" aria-hidden="true" />
      )}
    </div>
    <div className="card-text">
      {label && <p className="label">{label}</p>}
      {React.createElement(level, null, <A href={href}>{title}</A>)}
      {text && <p>{keep(text)}</p>}
      {children}
    </div>
  </li>
)
