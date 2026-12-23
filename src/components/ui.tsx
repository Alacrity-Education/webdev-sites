import React from 'react'
import { UI } from '@/i18n'
import type { Action, Media, Phone } from '@/types'
import { tel } from '@/utilities/site'

const t = UI.ro

/** Links to other sites carry an arrow and say so to screen readers. */
export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, className, children }) => {
  const out = href.startsWith('http')
  return (
    <a className={className} href={href} rel={out ? 'noopener' : undefined}>
      {children}
      {out && (
        <>
          <span aria-hidden="true">&nbsp;↗</span>
          <span className="sr"> ({t.external})</span>
        </>
      )}
    </a>
  )
}

/** Plain text with [label](address) links. */
export const Text: React.FC<{ children: string }> = ({ children }) => (
  <>
    {children.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
      return m ? (
        <A href={m[2]!} key={i}>
          {m[1]}
        </A>
      ) : (
        part
      )
    })}
  </>
)

/** The first button is filled, the others are outlined. */
export const Buttons: React.FC<{ actions?: Action[] }> = ({ actions }) =>
  actions?.length ? (
    <p className="buttons">
      {actions.map((a, i) => (
        <A className={i ? 'button button-line' : 'button'} href={a.href} key={a.href}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null

export const Marks: React.FC<{ items?: string[] }> = ({ items }) =>
  items?.length ? (
    <ul className="marks">
      {items.map((i) => (
        <li key={i}>
          <Text>{i}</Text>
        </li>
      ))}
    </ul>
  ) : null

/** Every phone number of the organisation, each on its own line. */
export const Phones: React.FC<{ phones: Phone[] }> = ({ phones }) => (
  <ul className="phones">
    {phones.map((p) => (
      <li key={p.number}>
        <a href={tel(p.number)}>{p.number}</a> <span>{p.label}</span>
      </li>
    ))}
  </ul>
)

export const Mails: React.FC<{ emails: string[] }> = ({ emails }) => (
  <ul>
    {emails.map((e) => (
      <li key={e}>
        <a className="mail" href={`mailto:${e}`}>
          {e}
        </a>
      </li>
    ))}
  </ul>
)

/** `sizes` is only needed for photos that have `variants`. */
export const Picture: React.FC<{ media: Media; className?: string; eager?: boolean; sizes?: string }> = ({ media: m, className, eager, sizes }) => {
  const many = sizes && m.variants && m.variants.length > 1
  return (
    <span className={['picture', className].filter(Boolean).join(' ')}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={m.alt}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
        height={m.height}
        loading={eager ? 'eager' : 'lazy'}
        sizes={many ? sizes : undefined}
        src={m.url}
        srcSet={many ? m.variants!.map((v) => `${v.url} ${v.width}w`).join(', ') : undefined}
        style={{ objectPosition: m.focus }}
        width={m.width}
      />
    </span>
  )
}

export type SectionProps = { id?: string; title?: string; text?: string; tone?: 'plain' | 'tint' }

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ id, title, text, tone, children }) => (
  <section className={tone === 'tint' ? 'section tint' : 'section'} id={id}>
    <div className="wrap">
      {title && <h2>{title}</h2>}
      {text && (
        <p className="intro">
          <Text>{text}</Text>
        </p>
      )}
      {children}
    </div>
  </section>
)
