import Link from 'next/link'
import React from 'react'
import type { Img, LinkItem, Mark } from './types'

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
    <a className={className} href={href} rel={isExternal(href) ? 'noopener' : undefined}>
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

/** Browsers break "Alege-ți" after the hyphen; a word joiner keeps it whole. */
const join = (s: string) => s.replace(/(\p{L})-(?=\p{Ll})/gu, '$1-\u2060')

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
            {part.slice(2, -2)}
          </mark>
        )
      return <React.Fragment key={i}>{join(part)}</React.Fragment>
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

/** Linked photos come in two widths, both made by the official site's own image server. */
export const Photo: React.FC<{ img: Img; sizes?: string; eager?: boolean }> = ({
  img,
  sizes = '100vw',
  eager,
}) => {
  const small = img.sizes?.small
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={img.alt}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      height={img.height}
      loading={eager ? 'eager' : 'lazy'}
      sizes={small ? sizes : undefined}
      src={img.url}
      srcSet={small ? `${small.url} ${small.width}w, ${img.url} ${img.width}w` : undefined}
      style={img.focus ? { objectPosition: img.focus } : undefined}
      width={img.width}
    />
  )
}

/** Red is kept for paying the visit fee, here and in the header. */
const buttonClass = (href: string, i: number) =>
  /plata-bilet|easy2visit/.test(href) ? 'btn btn-pay' : i ? 'btn btn-line' : 'btn'

export const Actions: React.FC<{ items?: LinkItem[] }> = ({ items }) =>
  items?.length ? (
    <p className="actions">
      {items.map((l, i) => (
        <A className={buttonClass(l.href, i)} href={l.href} key={l.href + l.label}>
          {l.label}
        </A>
      ))}
    </p>
  ) : null

const MARK_COLOR = { rosu: '#c8202c', albastru: '#1f4e9e', galben: '#f0bf1c' }
const MARK_LABEL = {
  cruce: { rosu: 'cruce roșie', albastru: 'cruce albastră', galben: 'cruce galbenă' },
  punct: { rosu: 'punct roșu', albastru: 'punct albastru', galben: 'punct galben' },
}
export const markColor = (m: Mark) => MARK_COLOR[m.color]
export const markLabel = (m: Mark) => MARK_LABEL[m.shape][m.color]

/** The painted trail sign: a coloured cross or dot on a white square. */
export const Waymark: React.FC<{ mark: Mark; size?: number }> = ({ mark, size = 40 }) => (
  <svg aria-hidden="true" className="waymark" height={size} viewBox="0 0 40 40" width={size}>
    <rect fill="#fff" height="37" stroke="#1d2a20" strokeWidth="1.5" width="37" x="1.5" y="1.5" />
    {mark.shape === 'cruce' ? (
      <path d="M15.5 7h9v8.5H33v9h-8.5V33h-9v-8.5H7v-9h8.5z" fill={markColor(mark)} />
    ) : (
      <circle cx="20" cy="20" fill={markColor(mark)} r="10.5" />
    )}
  </svg>
)
