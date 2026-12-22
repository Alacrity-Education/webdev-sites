import Link from 'next/link'
import React from 'react'
import type { BodyItem, Img } from './types'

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

/** Keeps "într-o" on one line: a word joiner after hyphens between letters. */
const join = (s: string) => s.replace(/(\p{L})-(?=\p{L})/gu, '$1-⁠')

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
      if (part.startsWith('**')) return <strong key={i}>{join(part.slice(2, -2))}</strong>
      if (part.startsWith('{{'))
        return (
          <mark className="placeholder" key={i}>
            {join(part.slice(2, -2))}
          </mark>
        )
      return <React.Fragment key={i}>{join(part)}</React.Fragment>
    })}
  </>
)

export const Body: React.FC<{ items?: BodyItem[] }> = ({ items }) => (
  <>
    {items?.map((p, i) => {
      if (Array.isArray(p) || typeof p === 'object') {
        const List = Array.isArray(p) ? 'ul' : 'ol'
        return (
          <List key={i}>
            {(Array.isArray(p) ? p : p.ol).map((l) => (
              <li key={l}>
                <Rich text={l} />
              </li>
            ))}
          </List>
        )
      }
      return p.startsWith('## ') ? (
        <h2 key={i}>
          <Rich text={p.slice(3)} />
        </h2>
      ) : p.startsWith('### ') ? (
        <h3 key={i}>
          <Rich text={p.slice(4)} />
        </h3>
      ) : (
        <p key={i}>
          <Rich text={p} />
        </p>
      )
    })}
  </>
)

/** Photos are linked from the club's own websites, in the sizes published there. */
export const Photo: React.FC<{ img: Img; eager?: boolean; className?: string; sizes?: string }> = ({
  img,
  eager,
  className,
  sizes = '(min-width: 900px) 36rem, 100vw',
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={img.alt}
    className={className}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={img.height}
    loading={eager ? 'eager' : 'lazy'}
    sizes={img.srcset ? sizes : undefined}
    src={img.url}
    srcSet={img.srcset?.map((s) => `${s.url} ${s.w}w`).join(', ')}
    style={img.focus ? { objectPosition: img.focus } : undefined}
    width={img.width}
  />
)

/** The edelweiss of the club's badge. The only ornament. */
export const Edelweiss: React.FC = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="" className="edelweiss" height={160} src="/floare-de-colt.webp" width={129} />
)
