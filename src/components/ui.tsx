import React from 'react'
import { UI } from '@/i18n'
import type { Action, Lang, Media, Phone } from '@/types'
import { tel } from '@/utilities/site'

/** Links to other sites carry an arrow and say so to screen readers. */
export const A: React.FC<{ href: string; lang: Lang; className?: string; children: React.ReactNode }> = ({ href, lang, className, children }) => {
  const out = href.startsWith('http')
  return (
    <a className={className} href={href} rel={out ? 'noopener' : undefined}>
      {children}
      {out && (
        <>
          <span aria-hidden="true">&nbsp;↗</span>
          <span className="sr"> ({UI[lang].external})</span>
        </>
      )}
    </a>
  )
}

/** Plain text with [label](address) links. Phone numbers become links that stay on one line. */
export const Text: React.FC<{ children: string; lang: Lang }> = ({ children, lang }) => (
  <>
    {children.split(/(\[[^\]]+\]\([^)]+\)|\b0\d{3} \d{3} \d{3}\b)/).map((part, i) => {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
      if (m)
        return (
          <A href={m[2]!} key={i} lang={lang}>
            {m[1]}
          </A>
        )
      return i % 2 ? (
        <a className="keep" href={tel(part)} key={i}>
          {part}
        </a>
      ) : (
        part
      )
    })}
  </>
)

/** The first button is filled, the others are outlined. */
export const Buttons: React.FC<{ actions?: Action[]; lang: Lang }> = ({ actions, lang }) =>
  actions?.length ? (
    <p className="buttons">
      {actions.map((a, i) => (
        <A className={i ? 'button button-line' : 'button'} href={a.href} key={a.href} lang={lang}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null

export const Phones: React.FC<{ phones: Phone[] }> = ({ phones }) => (
  <ul className="phones">
    {phones.map((p) => (
      <li key={p.number}>
        <span>{p.label}</span> <a href={tel(p.number)}>{p.number}</a>
      </li>
    ))}
  </ul>
)

export const Mail: React.FC<{ address: string }> = ({ address }) => (
  <a className="mail" href={`mailto:${address}`}>
    {address}
  </a>
)

export const altOf = (m: Media, lang: Lang) => m.alts?.[lang] ?? m.alt

export const Picture: React.FC<{ media: Media; lang: Lang; className?: string; eager?: boolean; sizes?: string }> = ({
  media: m,
  lang,
  className,
  eager,
  sizes = '(min-width: 52rem) 36rem, 100vw',
}) => (
  <span className={['picture', className].filter(Boolean).join(' ')}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={altOf(m, lang)}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      height={m.height}
      loading={eager ? 'eager' : 'lazy'}
      sizes={m.variants ? sizes : undefined}
      src={m.url}
      srcSet={m.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
      style={m.focus ? { objectPosition: m.focus } : undefined}
      width={m.width}
    />
  </span>
)

export type SectionProps = { id?: string; title?: string; text?: string; tone?: 'plain' | 'tint' }

export const Section: React.FC<SectionProps & { lang: Lang; children?: React.ReactNode }> = ({ id, title, text, tone, lang, children }) => (
  <section className={tone === 'tint' ? 'section tint' : 'section'} id={id}>
    <div className="wrap">
      {title && <h2>{title}</h2>}
      {text && (
        <p className="intro">
          <Text lang={lang}>{text}</Text>
        </p>
      )}
      {children}
    </div>
  </section>
)
