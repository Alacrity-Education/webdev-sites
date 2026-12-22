import React from 'react'
import { UI } from '@/i18n'
import type { Action, Lang, Media, Phone, Price } from '@/types'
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

/** Plain text with [label](address) links. */
export const Text: React.FC<{ children: string; lang: Lang }> = ({ children, lang }) => (
  <>
    {children.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
      return m ? (
        <A href={m[2]!} key={i} lang={lang}>
          {m[1]}
        </A>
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

/** Every phone number of the organisation, each on its own line. */
export const Phones: React.FC<{ phones: Phone[] }> = ({ phones }) => (
  <ul className="phones">
    {phones.map((p) => (
      <li key={p.number}>
        <span>{p.label}</span> <a href={tel(p.number)}>{p.number}</a>
      </li>
    ))}
  </ul>
)

export const Mails: React.FC<{ emails: string[] }> = ({ emails }) => (
  <ul className="mails">
    {emails.map((e) => (
      <li key={e}>
        <a className="mail" href={`mailto:${e}`}>
          {e}
        </a>
      </li>
    ))}
  </ul>
)

/** Prices of one room, one line for each number of guests, with the unit the official list gives. */
export const Prices: React.FC<{ prices: Price[]; unit: string }> = ({ prices, unit }) => (
  <dl className="prices">
    {prices.map((p) => (
      <div key={p.who}>
        <dt>{p.who}</dt>
        <dd>
          <strong>{p.price}</strong> {unit}
        </dd>
      </div>
    ))}
  </dl>
)

/** A linked photo. `sizes` turns on the smaller published copies. */
export const Picture: React.FC<{ media: Media; className?: string; eager?: boolean; sizes?: string }> = ({ media: m, className, eager, sizes }) => (
  <span className={['picture', className].filter(Boolean).join(' ')}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={m.alt}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      height={m.height}
      loading={eager ? 'eager' : 'lazy'}
      sizes={sizes && m.variants ? sizes : undefined}
      src={m.url}
      srcSet={sizes && m.variants ? m.variants.map((v) => `${v.url} ${v.width}w`).join(', ') : undefined}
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
