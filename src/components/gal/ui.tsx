import Link from 'next/link'
import React from 'react'

import type { Img, LinkItem } from './content'

const isInternal = (href: string) => href.startsWith('/') || href.startsWith('#')
const fileType = (href: string) => href.match(/\.(pdf|zip|docx?|xlsx?)$/i)?.[1]?.toUpperCase()

/** Internal links go through next/link; links to other sites carry an arrow, documents their type. */
export const A: React.FC<
  { href: string; children: React.ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>
> = ({ href, children, ...rest }) => {
  if (isInternal(href))
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    )
  if (!href.startsWith('http'))
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    )
  const type = fileType(href)
  return (
    <a href={href} rel="noopener" {...rest}>
      {children}
      {type ? <span className="filetype"> ({type})</span> : <span aria-hidden="true">&nbsp;↗</span>}
      <span className="sr-only"> (pe alt site)</span>
    </a>
  )
}

const DAY_MONTH =
  /(\d) (?=(?:ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)\b)/g

/** Browsers break "într-o" after the hyphen and "11 octombrie" at the space; both stay together. */
export const tie = (s: string) =>
  s
    .replace(/(\p{L})-(\p{L})/gu, '$1-\u2060$2')
    .replace(DAY_MONTH, '$1\u00a0')
    .replace(/ km²/g, '\u00a0km²')

/** Paragraph text from JSON; the only markup understood is [label](href). */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
      const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      return m ? (
        <A key={i} href={m[2]!}>
          {tie(m[1]!)}
        </A>
      ) : (
        tie(part)
      )
    })}
  </>
)

/** Something the association has not published. Visible on purpose. */
export const Missing: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="missing">
    <strong>De completat</strong> <span>{children}</span>
  </p>
)

export const Photo: React.FC<{ image: Img; sizes?: string; eager?: boolean }> = ({
  image,
  sizes = '(max-width: 900px) 100vw, 640px',
  eager,
}) => {
  const set = image.variants ?? (image.small ? [image.small, image] : [])
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.url}
      srcSet={set.length ? set.map((v) => `${v.url} ${v.width}w`).join(', ') : undefined}
      sizes={set.length ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}

/** A photo with its own caption and author, both from the media record. */
export const Figure: React.FC<{ image: Img; caption?: string; sizes?: string }> = ({
  image,
  caption,
  sizes,
}) => {
  const words = [caption ?? image.caption, image.credit && `Foto: ${image.credit}`]
    .filter(Boolean)
    .join('. ')
  return (
    <figure className="picture">
      <Photo image={image} sizes={sizes} />
      {words && <figcaption>{tie(words)}</figcaption>}
    </figure>
  )
}

export const Buttons: React.FC<{ links: LinkItem[] }> = ({ links }) => (
  <p className="buttons">
    {links.map((l, i) => (
      <A key={l.href} href={l.href} className={i ? 'button button--line' : 'button'}>
        {l.label}
      </A>
    ))}
  </p>
)

export const DocList: React.FC<{ items: LinkItem[] }> = ({ items }) => (
  <ul className="docs">
    {items.map((d) => (
      <li key={d.href + d.label}>
        <A href={d.href}>{d.label}</A>
        {d.note && <span className="small">{d.note}</span>}
      </li>
    ))}
  </ul>
)

/** One part of an inner page. */
export const Part: React.FC<{ heading?: string; id?: string; children: React.ReactNode }> = ({
  heading,
  id,
  children,
}) => (
  <section id={id} className="part">
    {heading && <h2>{tie(heading)}</h2>}
    {children}
  </section>
)
