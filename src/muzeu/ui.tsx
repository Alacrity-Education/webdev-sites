import Link from 'next/link'
import React from 'react'
import type { Img, LinkItem } from './types'

const WIDTHS = [480, 960, 1600]

/**
 * A photo on the museum's own website. Its host makes smaller copies on request
 * (?w=960), so the browser gets one that fits instead of the camera file.
 */
export const Picture: React.FC<{ image: Img; sizes?: string; eager?: boolean; alt?: string }> = ({
  image,
  sizes = '100vw',
  eager,
  alt,
}) => {
  const top = Math.min(image.max ?? 1600, image.width)
  const widths = [...WIDTHS.filter((w) => w < top), top]
  const at = (w: number) => (w === image.width ? image.url : `${image.url}?w=${w}`)
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={at(top)}
      srcSet={widths.length > 1 ? widths.map((w) => `${at(w)} ${w}w`).join(', ') : undefined}
      sizes={widths.length > 1 ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={alt ?? image.alt}
      className={image.whole ? 'is-whole' : undefined}
      style={image.focus ? { objectPosition: image.focus } : undefined}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}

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

/** Keeps 09:00–17:00, XIX–XX, XIX-lea, într-o and phone numbers on one line. */
export const keep = (t: string) =>
  t
    .replace(/([\dIVX])–(?=[\dIVX])/g, '$1\u2060–\u2060')
    .replace(/(\p{L})-(?=\p{L})/gu, '$1\u2060-\u2060')
    .replace(/ – /g, '\u00a0– ')
    .replace(/„Teodor Cincu”/g, '„Teodor\u00a0Cincu”')
    .replace(/(\d{4}) (\d{3}) (\d{3})/g, '$1\u00a0$2\u00a0$3')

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
            {link[1]}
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

/** The one card of the site. */
export const Card: React.FC<{
  title: string
  href?: string
  label?: React.ReactNode
  text?: string
  image?: Img
}> = ({ title, href, label, text, image }) => (
  <li className={`card${image ? ' has-image' : ''}`}>
    {image && <Picture image={image} alt="" sizes="(min-width: 640px) 33vw, 100vw" />}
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

/** The motif: the museum's own line drawing of its front, in white, for green grounds. */
export const Facade = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img className="facade" src="/images/fatada-alb.webp" alt="" width={1343} height={767} loading="lazy" />
)
