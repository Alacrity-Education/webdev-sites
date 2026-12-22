import Link from 'next/link'
import React from 'react'
import type { Img, LinkItem } from './types'

export const Picture: React.FC<{ image: Img; eager?: boolean; alt?: string; sizes?: string }> = ({
  image,
  eager,
  alt,
  sizes = '(min-width: 960px) 40vw, 100vw',
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    srcSet={image.srcSet}
    sizes={image.srcSet && sizes}
    width={image.width}
    height={image.height}
    alt={alt ?? image.alt}
    style={image.position ? { objectPosition: image.position } : undefined}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
  />
)

const file = (href: string) => href.match(/\.(pdf|docx?|jpe?g|png)$/i)?.[1]?.toUpperCase()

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
      {children}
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
  t.replace(/(\d) (?=(lei|euro|ani|mp|ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)\b)/g, '$1\u00a0').replace(/ – /g, '\u00a0– ').replace(/([\dIVX])–(?=[\dIVX])/g, '$1\u2060–\u2060').replace(/(\p{L}{1,6})-(?=\p{L}{1,4}(?!\p{L}))/gu, '$1\u2060-\u2060')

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

/** The one motif: the embroidered stripe in the centre's logo (public/broderie.svg, one repeat). */
export const Stripe: React.FC = () => <span className="stripe" aria-hidden="true" />
