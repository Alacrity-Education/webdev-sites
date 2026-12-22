import Link from 'next/link'
import React from 'react'
import type { Img } from './types'

const isExternal = (href: string) => /^https?:/.test(href)

/** Internal links use the router; external ones carry an arrow and a hidden note. */
export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({
  href,
  className,
  children,
}) =>
  href.startsWith('/') || href.startsWith('#') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href} {...(isExternal(href) ? { rel: 'noopener' } : {})}>
      {children}
      {isExternal(href) && (
        <>
          <span aria-hidden="true" className="ext">
            {'\u00a0'}↗
          </span>
          <span className="sr-only"> (pe alt site)</span>
        </>
      )}
    </a>
  )

/** Keeps "e-mail", "într-un", "8:00–10:00", "nr. 1" and "interior 101" on one line. */
const tie = (s: string) =>
  s
    .replace(/(?<!\p{L})(\p{L}{1,3})-(?=\p{L})/gu, '$1\u2060-\u2060')
    .replace(/(?<=\p{L})-(?=\p{L}{1,2}(?!\p{L}))/gu, '\u2060-\u2060')
    .replace(/(?<=\d)–(?=\d)/g, '\u2060–\u2060')
    .replace(/(?<=nr\.|interior|V\.A\.) (?=[\dU])/g, '\u00a0')

/** Inline marks for text fields: [text](url), **bold**, {{De completat: …}}. */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\{\{[^}]+\}\})/g).map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
      if (link)
        return (
          <A className={link[2]!.startsWith('tel:') ? 'tel' : undefined} href={link[2]!} key={i}>
            {tie(link[1]!)}
          </A>
        )
      if (part.startsWith('**')) return <strong key={i}>{tie(part.slice(2, -2))}</strong>
      if (part.startsWith('{{'))
        return (
          <mark className="placeholder" key={i}>
            {tie(part.slice(2, -2))}
          </mark>
        )
      return <React.Fragment key={i}>{tie(part)}</React.Fragment>
    })}
  </>
)

export const Paras: React.FC<{ items?: string[] }> = ({ items }) => (
  <>
    {items?.map((p, i) => (
      <p key={i}>
        <Rich text={p} />
      </p>
    ))}
  </>
)

export const Items: React.FC<{ items?: string[] }> = ({ items }) =>
  items?.length ? (
    <ul>
      {items.map((t) => (
        <li key={t}>
          <Rich text={t} />
        </li>
      ))}
    </ul>
  ) : null

export const Tel: React.FC<{ number: string }> = ({ number }) => (
  <a className="tel" href={`tel:+4${number.replace(/\D/g, '')}`}>
    {number}
  </a>
)

/** Photos are linked from the library's own website, in the sizes it serves.
 *  `sizes` is the width of the picture on the page, as in the HTML attribute. */
export const Photo: React.FC<{
  img: Img
  eager?: boolean
  className?: string
  sizes?: string
  decorative?: boolean
}> = ({ img, eager, className, sizes = '(min-width: 60rem) 38rem, 100vw', decorative }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={decorative ? '' : img.alt}
    className={className}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={img.height}
    loading={eager ? 'eager' : 'lazy'}
    sizes={img.variants ? sizes : undefined}
    src={img.url}
    srcSet={
      img.variants &&
      [...img.variants, { url: img.url, width: img.width }]
        .map((v) => `${v.url} ${v.width}w`)
        .join(', ')
    }
    style={img.focus ? { objectPosition: img.focus } : undefined}
    width={img.width}
  />
)
