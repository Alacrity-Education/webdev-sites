import Link from 'next/link'
import React from 'react'
import type { Img, LinkItem } from './types'

/** A photo on the museum's own website. */
export const Picture: React.FC<{ image: Img; eager?: boolean; alt?: string }> = ({ image, eager, alt }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    width={image.width}
    height={image.height}
    alt={alt ?? image.alt}
    className={image.ground ? 'is-whole is-photo' : image.whole ? 'is-whole' : undefined}
    style={{ objectPosition: image.focus, background: image.ground }}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
  />
)

export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({
  href,
  className,
  children,
}) =>
  /^(https?:|tel:|mailto:|#)/.test(href) ? (
    <a href={href} className={className}>
      {children}
      {href.startsWith('http') && (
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

/** Keeps 10:00–17:00, XIX–XX, într-o, „nr. 16” and phone numbers on one line. */
export const keep = (t: string) =>
  t
    .replace(/([\dIVX])–(?=[\dIVX])/g, '$1\u2060–\u2060')
    .replace(/(\p{L})-(?=\p{L})/gu, '$1\u2060-\u2060')
    .replace(/ – /g, '\u00a0– ')
    .replace(/\b(nr\.|str\.|jud\.|dr\.) /gi, '$1\u00a0')
    .replace(/(\d{4}) (\d{3}) (\d{3})/g, '$1\u00a0$2\u00a0$3')
    .replace(/(\d) (lei|ani)\b/g, '$1\u00a0$2')

/** Phone numbers and the museum's e-mail addresses in running text become links. */
const contacts = (t: string) =>
  t.split(/(\b0\d{3} \d{3} \d{3}\b|\b[a-z]+@mncr\.ro\b)/g).map((part, i) =>
    /^0\d{3} \d{3} \d{3}$/.test(part) ? (
      <a key={i} href={`tel:+4${part.replace(/ /g, '')}`}>
        {keep(part)}
      </a>
    ) : /^[a-z]+@mncr\.ro$/.test(part) ? (
      <a key={i} href={`mailto:${part}`}>
        {part}
      </a>
    ) : (
      keep(part)
    ),
  )

/** Inline marks allowed in content strings: **bold**, *italic*, [text](address). */
export const Inline: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{keep(part.slice(2, -2))}</strong>
      if (part.startsWith('*') && part.length > 2) return <em key={i}>{keep(part.slice(1, -1))}</em>
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      return link ? (
        <A key={i} href={link[2]!}>
          {keep(link[1]!)}
        </A>
      ) : (
        <React.Fragment key={i}>{contacts(part)}</React.Fragment>
      )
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
  <li className="card">
    {image && <Picture image={image} alt={href ? '' : undefined} />}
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

/** The motif: the ornament in the middle of the museum's seal, redrawn as lines. */
export const Emblem: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="296 122 312 660" aria-hidden="true" fill="none" stroke="currentColor" strokeLinejoin="round">
    <g strokeWidth="9">
      <path d="M410 168V128h84v40h106c2 92-34 164-92 214l90-14v154l-86-19c54 42 82 114 84 213h-60v59h-62v-59h-44v59h-62v-59h-60c2-99 30-171 84-213l-86 19V368l90 14c-58-50-94-122-92-214z" />
    </g>
    <g strokeWidth="4">
      <path d="M326 192h252c-4 84-44 154-104 200m0 92c58 44 92 112 98 208H332c6-96 40-164 98-208m0-92c-60-46-100-116-104-200" />
      <path d="M430 410l-94-14v98l94-18m44-66l94-14v98l-94-18" />
      <circle cx="452" cy="438" r="31" />
      <circle cx="452" cy="438" r="17" />
      <path d="M436 366c-46-34-72-84-66-134 4-24 24-22 38 0 22 38 30 84 28 134zm32 0c46-34 72-84 66-134-4-24-24-22-38 0-22 38-30 84-28 134z" />
      <path d="M452 384c-2-60-6-104-22-148-8-34 52-34 44 0-16 44-20 88-22 148z" />
      <path d="M434 534c-38 26-68 72-66 114 4 26 24 24 38 2 20-32 28-70 28-116zm36 0c38 26 68 72 66 114-4 26-24 24-38 2-20-32-28-70-28-116z" />
      <path d="M452 496c-2 54-6 92-20 142-8 38 48 38 40 0-14-50-18-88-20-142z" />
      <path d="M387 716v40h25v-40m80 0v40h25v-40" />
    </g>
  </svg>
)
