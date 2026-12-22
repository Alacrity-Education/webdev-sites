import Link from 'next/link'
import React from 'react'
import type { Img, LinkItem } from './types'

/** Widths come from the record, so the browser picks a copy that fits. */
export const Picture: React.FC<{ image: Img; sizes?: string; eager?: boolean; alt?: string }> = ({
  image,
  sizes = '100vw',
  eager,
  alt,
}) => {
  const several = image.variants.length > 1
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.url}
      srcSet={several ? image.variants.map((v) => `${v.url} ${v.width}w`).join(', ') : undefined}
      sizes={several ? sizes : undefined}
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

/** The museum's own drawing of the palace, from its logo. */
export const Palace: React.FC<{ className?: string }> = ({ className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/images/palat.svg" alt="" width={276} height={108} className={className} />
)

const isExternal = (href: string) => /^https?:/.test(href)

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

/** Keeps 08:00–16:00, XIX–XX, XIX-lea, nr. 141 and phone numbers on one line. */
export const keep = (t: string) =>
  t
    .replace(/([\dIVX])–(?=[\dIVX])/g, '$1⁠–⁠')
    .replace(/(\p{L})-(?=\p{L})/gu, '$1⁠-⁠')
    .replace(/ – /g, ' – ')
    .replace(/\b(nr\.|Sf\.|Str\.|dr\.|sec\.) /g, '$1 ')
    .replace(/800163 /g, '800163\u00a0')
    .replace(/(\d{4}) (\d{3}) (\d{3})/g, '$1 $2 $3')

/** Inline marks allowed in content strings: **bold**, *italic*, [text](address). */
export const Inline: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{keep(part.slice(2, -2))}</strong>
      if (part.startsWith('*') && part.length > 2) return <em key={i}>{keep(part.slice(1, -1))}</em>
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link)
        return (
          <A key={i} href={link[2]!}>
            {keep(link[1]!)}
          </A>
        )
      return keep(part)
    })}
  </>
)

/** A fact the museum still has to supply. */
export const Missing: React.FC<{ body: string }> = ({ body }) => (
  <p className="todo">
    <strong>De completat de muzeu:</strong> {keep(body)}
  </p>
)

/** Paragraphs; "## " starts a small heading, "> " a quotation, "!! " a missing fact. */
export const Paragraphs: React.FC<{ body: string[] }> = ({ body }) => (
  <>
    {body.map((p, i) =>
      p.startsWith('## ') ? (
        <h3 key={i}>{keep(p.slice(3))}</h3>
      ) : p.startsWith('!! ') ? (
        <Missing key={i} body={p.slice(3)} />
      ) : p.startsWith('> ') ? (
        <blockquote key={i}>
          <p>{keep(p.slice(2))}</p>
        </blockquote>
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

/** The one card of the site. `art` puts the palace drawing where a photo is missing. */
export const Card: React.FC<{
  title: string
  href?: string
  label?: React.ReactNode
  text?: string
  image?: Img
  art?: boolean
  sizes?: string
}> = ({ title, href, label, text, image, art, sizes = '(min-width: 1000px) 24rem, (min-width: 640px) 50vw, 100vw' }) => (
  <li className="card">
    {image ? <Picture image={image} alt="" sizes={sizes} /> : art && <span className="card-art"><Palace /></span>}
    <div>
      {label && <p className="card-label">{label}</p>}
      <h3>{href ? <A href={href}>{keep(title)}</A> : keep(title)}</h3>
      {text && (
        <p>
          <Inline text={text} />
        </p>
      )}
    </div>
  </li>
)
