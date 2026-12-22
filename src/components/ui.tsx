import React from 'react'
import { t } from '@/site/strings'
import type { Img, Lang, LinkItem, Mark } from '@/site/types'

const isExternal = (href: string) => /^https?:/.test(href)

/** External links carry an arrow and a hidden note. */
export const A: React.FC<{ href: string; lang: Lang; className?: string; children: React.ReactNode }> = ({ href, lang, className, children }) => (
  <a className={className} href={href} rel={isExternal(href) ? 'noopener' : undefined}>
    {children}
    {isExternal(href) && (
      <>
        <span aria-hidden="true" className="ext">{'\u00a0'}↗</span>
        <span className="sr"> ({t(lang).external})</span>
      </>
    )}
  </a>
)

/** Browsers break "Alege-ți" after the hyphen; a word joiner keeps it whole. */
const join = (s: string) => s.replace(/(\p{L})-(?=\p{Ll})/gu, '$1-\u2060')

/** Inline marks for text fields: [text](url), **bold**, {{De completat: …}}. */
export const Rich: React.FC<{ text: string; lang: Lang }> = ({ text, lang }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\{\{[^}]+\}\})/g).map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
      if (link) return <A href={link[2]!} key={i} lang={lang}>{link[1]}</A>
      if (part.startsWith('**')) return <strong key={i}>{join(part.slice(2, -2))}</strong>
      if (part.startsWith('{{')) return <mark className="placeholder" key={i}>{part.slice(2, -2)}</mark>
      return <React.Fragment key={i}>{join(part)}</React.Fragment>
    })}
  </>
)

export const Paras: React.FC<{ items?: string[]; lang: Lang }> = ({ items, lang }) => (
  <>{items?.map((p, i) => <p key={i}><Rich lang={lang} text={p} /></p>)}</>
)

export const Photo: React.FC<{ img: Img; lang: Lang; sizes?: string; eager?: boolean }> = ({ img, lang, sizes = '100vw', eager }) => {
  const small = img.sizes?.small
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={lang === 'ro' ? img.alt : img.altEn}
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

export const Figure: React.FC<{ img: Img; lang: Lang; caption?: string; sizes?: string; link?: boolean; className?: string }> = ({ img, lang, caption, sizes, link, className }) => {
  const photo = <Photo img={img} lang={lang} sizes={sizes} />
  return (
    <figure className={className}>
      {link ? <a href={img.url}>{photo}</a> : photo}
      {(caption || img.credit) && (
        <figcaption>
          {caption}
          {caption && img.credit && '. '}
          {img.credit && `${t(lang).photo}: ${img.credit}`}
        </figcaption>
      )}
    </figure>
  )
}

export const Actions: React.FC<{ items?: LinkItem[]; lang: Lang }> = ({ items, lang }) =>
  items?.length ? (
    <p className="actions">
      {items.map((l, i) => <A className={i ? 'btn btn-line' : 'btn'} href={l.href} key={l.href + l.label} lang={lang}>{l.label}</A>)}
    </p>
  ) : null

export const PAINT = { rosu: '#d3222a', albastru: '#0b72b9', galben: '#f2b705' }

/** The painted trail sign, as it stands on the trees: the shape on a white square. */
export const Waymark: React.FC<{ mark: Mark; size?: number }> = ({ mark, size = 40 }) => (
  <svg aria-hidden="true" className="waymark" height={size} viewBox="0 0 40 40" width={size}>
    <rect fill="#fff" height="38" stroke="#5d605b" strokeWidth="1.5" width="38" x="1" y="1" />
    <g fill={PAINT[mark.color]}>
      {mark.shape === 'banda' && <path d="M13.5 1.75h13v36.5h-13z" />}
      {mark.shape === 'cruce' && <path d="M15.5 6.5h9v9h9v9h-9v9h-9v-9h-9v-9h9z" />}
      {mark.shape === 'triunghi' && <path d="M20 7 34.5 32.5h-29z" />}
    </g>
  </svg>
)
