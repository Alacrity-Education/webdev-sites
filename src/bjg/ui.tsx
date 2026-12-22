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
      // A word joiner keeps ranges such as 8:00–14:00 on one line.
      return <React.Fragment key={i}>{part.replace(/(\d–)(?=\d)/g, '$1\u2060')}</React.Fragment>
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

/** One size for photos linked from the library's website, several for our own copies. */
export const Photo: React.FC<{ img: Img; eager?: boolean; className?: string; sizes?: string }> = ({
  img,
  eager,
  className,
  sizes = '(min-width: 60rem) 36rem, 100vw',
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={img.alt}
    className={className}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={img.height}
    loading={eager ? 'eager' : 'lazy'}
    sizes={img.variants ? sizes : undefined}
    src={img.url}
    srcSet={img.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    style={img.focus ? { objectPosition: img.focus } : undefined}
    width={img.width}
  />
)
