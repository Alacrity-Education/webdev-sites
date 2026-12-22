import Link from 'next/link'
import React from 'react'
import type { Img, LinkItem } from './types'

/** Image with a smaller copy, when its record in content/media has sizes.small. */
export const Picture: React.FC<{ image: Img; sizes?: string; eager?: boolean; alt?: string }> = ({
  image,
  sizes = '100vw',
  eager,
  alt,
}) => {
  const small = image.sizes?.small
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.url}
      srcSet={small ? `${small.url} ${small.width}w, ${image.url} ${image.width}w` : undefined}
      sizes={small ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={alt ?? image.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}

const file = (href: string) => href.match(/\.(pdf|docx?|jpe?g|png)$/i)?.[1]?.toUpperCase()

/** Lets a long e-mail address break before the @, not in the middle of a word. */
const mailBreak = (c: React.ReactNode) => {
  const at = typeof c === 'string' ? c.match(/^(\S+)(@\S+)$/) : null
  return at ? (
    <>
      {at[1]}
      <wbr />
      {at[2]}
    </>
  ) : (
    c
  )
}

export const A: React.FC<{ href: string; className?: string; plain?: boolean; children: React.ReactNode }> = ({
  href,
  className,
  plain,
  children,
}) => {
  if (!/^(https?:|tel:|mailto:|#)/.test(href))
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  const kind = file(href)
  return (
    <a href={href} className={className}>
      {mailBreak(children)}
      {/^https?:/.test(href) &&
        !plain &&
        (kind ? (
          <span className="file">{`\u00a0(${kind.replace(/JPE?G|PNG/, 'imagine')})`}</span>
        ) : (
          <>
            <span aria-hidden="true">{'\u00a0'}↗</span>
            <span className="sr-only"> (pe alt site)</span>
          </>
        ))}
    </a>
  )
}

/** Keeps ranges and hyphenated words such as „într-o” on one line, with word joiners. */
export const keep = (t: string) =>
  t.replace(/ediția a /g, 'ediția\u00a0a\u00a0').replace(/(\d) (?=(lei|euro|ani|mp|ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)\b)/g, '$1\u00a0').replace(/ – /g, '\u00a0– ').replace(/([\dIVX])–(?=[\dIVX])/g, '$1\u2060–\u2060').replace(/(\p{L}{1,6})-(?=\p{L}{1,4}(?!\p{L}))/gu, '$1\u2060-\u2060')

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

/** A paragraph, or a small heading when the string starts with "## ". */
export const Paragraphs: React.FC<{ body: string[] }> = ({ body }) => (
  <>
    {body.map((p, i) =>
      p.startsWith('## ') ? (
        <h3 key={i}>{keep(p.slice(3))}</h3>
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

/** The one motif: the small rhombi the weavers call „pui”, as a woven hem. Used under the header and over the footer. */
export const Hem = () => <div className="hem" aria-hidden="true" />
