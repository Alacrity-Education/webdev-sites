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
            ↗
          </span>
          <span className="sr-only"> (pe alt site)</span>
        </>
      )}
    </a>
  )

/** No line break inside „într-o”, „OCM-SCM” or „10–14”. */
const keep = (t: string) =>
  t.replace(/(\p{L})-(?=\p{L})/gu, '$1-\u2060').replace(/(\d)–(?=\d)/g, '$1–\u2060')

/** Inline marks for text fields: [text](url), **bold**, {{De completat: …}}. */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\{\{[^}]+\}\})/g).map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
      if (link)
        return (
          <A href={link[2]!} key={i}>
            {link[1]}
          </A>
        )
      if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
      if (part.startsWith('{{'))
        return (
          <mark className="placeholder" key={i}>
            {part.slice(2, -2)}
          </mark>
        )
      return <React.Fragment key={i}>{keep(part)}</React.Fragment>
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

/** The export has no image optimiser; the two prepared widths are enough. */
export const Photo: React.FC<{ img: Img; sizes?: string; eager?: boolean; className?: string }> = ({
  img,
  sizes = '100vw',
  eager,
  className,
}) => {
  const small = img.sizes?.small
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={img.alt}
      className={className}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      height={img.height}
      loading={eager ? 'eager' : 'lazy'}
      sizes={small ? sizes : undefined}
      style={img.focus ? { objectPosition: img.focus } : undefined}
      src={img.url}
      srcSet={small ? `${small.url} ${small.width}w, ${img.url} ${img.width}w` : undefined}
      width={img.width}
    />
  )
}
