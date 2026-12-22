import React from 'react'
import { UI } from '@/i18n'
import type { Action, Media } from '@/types'
import { tel } from '@/utilities/site'

const t = UI.ro

/** Links to other sites carry an arrow, open in a new tab and say so to screen readers. */
export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, className, children }) => {
  const out = href.startsWith('http')
  return (
    <a className={className} href={href} rel={out ? 'noopener' : undefined} target={out ? '_blank' : undefined}>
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

export const Tel: React.FC<{ number: string }> = ({ number }) => (
  <a className="tel" href={tel(number)}>
    {number}
  </a>
)

export const Mail: React.FC<{ address: string }> = ({ address }) => (
  <a className="mail" href={`mailto:${address}`}>
    {address}
  </a>
)

/** The name set in type, with the orange bar of the firm's own photo titles. Replace it when the firm supplies its logo. */
export const Wordmark: React.FC<{ name: string }> = ({ name }) => <span className="wordmark barred">{name}</span>

export const Picture: React.FC<{ media: Media; className?: string; eager?: boolean }> = ({ media: m, className, eager }) => (
  <span className={['picture', className].filter(Boolean).join(' ')}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={m.alt}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      height={m.height}
      loading={eager ? 'eager' : 'lazy'}
      src={m.url}
      style={{ objectPosition: m.focus }}
      width={m.width}
    />
  </span>
)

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
