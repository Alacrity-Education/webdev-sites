import Link from 'next/link'
import React from 'react'
import type { Card as CardData, Img, LinkItem } from './types'

/** A picture on the museum's own website. `crop` shows one part of it without copying the file. */
export const Picture: React.FC<{ image: Img; eager?: boolean; whole?: boolean; alt?: string }> = ({
  image,
  eager,
  whole,
  alt = image.alt,
}) => {
  const [x, y, w, h] = (!whole && image.crop) || [0, 0, image.width, image.height]
  return (
    <span className="picture" style={{ aspectRatio: `${w} / ${h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.url}
        width={image.width}
        height={image.height}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        style={{
          width: `${(image.width / w) * 100}%`,
          left: `${(-x / w) * 100}%`,
          top: `${(-y / h) * 100}%`,
        }}
      />
    </span>
  )
}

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

/** Keeps 9.00–16.30, XIX-lea, într-o, „10 lei” and phone numbers on one line. */
export const keep = (t: string) =>
  t
    .replace(/([\dIVX])–(?=[\dIVX])/g, '$1\u2060–\u2060')
    .replace(/(\p{L})-(?=\p{L})/gu, '$1\u2060-\u2060')
    .replace(/ – /g, '\u00a0– ')
    .replace(/(\d) (lei|mp|de piese|ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)/g, '$1\u00a0$2')
    .replace(/(nr\.|str\.|Str\.) /g, '$1\u00a0')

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
    <strong>De completat de muzeu:</strong> <Inline text={body} />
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

/** The one card of the site. */
export const Card: React.FC<Omit<CardData, 'label'> & { label?: React.ReactNode }> = ({
  title,
  href,
  label,
  text,
  image,
}) => (
  <li className="card">
    {image && <Picture image={image} alt="" />}
    <div>
      <h3>{href ? <A href={href}>{keep(title)}</A> : keep(title)}</h3>
      {label && <p className="card-label">{label}</p>}
      {text && (
        <p>
          <Inline text={text} />
        </p>
      )}
    </div>
  </li>
)

/** The motif: the hatched letters of the museum's logo, as a band of slanted lines. */
export const Hatch = () => <div className="hatch" aria-hidden="true" />
