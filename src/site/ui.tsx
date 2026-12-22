import Link from 'next/link'
import React from 'react'
import type { CardItem, Img, LinkItem } from './types'

export const Picture: React.FC<{ image: Img; sizes?: string; eager?: boolean; alt?: string }> = ({
  image,
  sizes = '100vw',
  eager,
  alt,
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    srcSet={image.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    sizes={image.variants ? sizes : undefined}
    width={image.width}
    height={image.height}
    alt={alt ?? image.alt}
    style={image.focus ? { objectPosition: image.focus } : undefined}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
  />
)

/** Keeps 9:00–17:00, 0733 730 573 and "într-o" on one line. */
export const tidy = (t: string) =>
  t
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
    .replace(/([\p{L}]{1,6})-(?=[\p{L}]{1,3}(?![\p{L}-]))/gu, '$1-\u2060')
    .replace(/(0\d{3}) (\d{3}) (\d{3})/g, '$1\u00a0$2\u00a0$3')
    .replace(/(\d) de ani(?![\p{L}])/gu, '$1\u00a0de\u00a0ani')
    .replace(/(?<![\p{L}])(nr\.|anexa) (?=\d)/gu, '$1\u00a0')
    .replace(/(\d) (?=(?:lei|leu|km|ani|ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)(?![\p{L}]))/gu, '$1\u00a0')

export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, className, children }) => {
  if (/^https?:/.test(href))
    return (
      <a href={href} className={className}>
        {children}
        <span aria-hidden="true">{'\u00a0'}↗</span>
        <span className="sr-only"> (pe alt site)</span>
      </a>
    )
  if (/^(tel:|mailto:|#)/.test(href))
    return (
      <a href={href} className={className}>
        {children}
      </a>
    )
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

/** Inline marks allowed in content strings: **bold**, *italic*, [text](address). */
export const Inline: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{tidy(part.slice(2, -2))}</strong>
      if (part.startsWith('*') && part.length > 2) return <em key={i}>{tidy(part.slice(1, -1))}</em>
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link)
        return (
          <A key={i} href={link[2]!}>
            {tidy(link[1]!)}
          </A>
        )
      return tidy(part)
    })}
  </>
)

/** A paragraph, or a small heading when the string starts with "## ". */
export const Paragraphs: React.FC<{ body: string[] }> = ({ body }) => (
  <>
    {body.map((p, i) =>
      p.startsWith('## ') ? (
        <h3 key={i}>{tidy(p.slice(3))}</h3>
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
          <A href={l.href} className="button">
            {l.label}
          </A>
        </li>
      ))}
    </ul>
  ) : null

/** The one card of the site: sections, exhibitions and collections. */
export const Card: React.FC<CardItem & { children?: React.ReactNode }> = ({ title, href, label, text, image, whole, children }) => (
  <li className="card">
    <div className={`frame${whole ? ' is-whole' : ''}`}>
      {image && <Picture image={image} alt="" sizes="(min-width: 1000px) 25rem, (min-width: 600px) 50vw, 100vw" />}
    </div>
    <h3>{href ? <A href={href}>{tidy(title)}</A> : tidy(title)}</h3>
    {label && <p className="label">{tidy(label)}</p>}
    {text && (
      <p>
        <Inline text={text} />
      </p>
    )}
    {children}
  </li>
)

export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
