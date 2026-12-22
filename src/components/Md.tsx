import Link from 'next/link'
import React from 'react'
import { type Lang, UI } from '@/i18n'
import type { Action } from '@/types'
import { tel } from '@/utilities/phone'
import { joined } from '@/utilities/text'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; lang: Lang; className?: string; children: React.ReactNode }> = ({ href, lang, className, children }) =>
  href.startsWith('/') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href.startsWith('tel:') ? tel(href) : href}>
      {children}
      {/^https?:/.test(href) && (
        <>
          <span aria-hidden="true" className="ext">
            {'⁠ ↗'}
          </span>
          <span className="sr"> ({UI[lang].menu.external})</span>
        </>
      )}
    </a>
  )

export const Phone: React.FC<{ children: string; className?: string }> = ({ children, className }) => (
  <a className={className} href={tel(children)}>
    {children}
  </a>
)

export const Md: React.FC<{ children: string; lang: Lang }> = ({ children, lang }) => {
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of children.matchAll(TOKEN)) {
    if (m.index > last) out.push(joined(children.slice(last, m.index)))
    out.push(
      m[1] ? (
        <strong key={m.index}>{joined(m[1])}</strong>
      ) : (
        <A href={m[3]!} key={m.index} lang={lang}>
          {joined(m[2]!)}
        </A>
      ),
    )
    last = m.index + m[0].length
  }
  out.push(joined(children.slice(last)))
  return <>{out}</>
}

export const Paragraphs: React.FC<{ text?: string[]; lang: Lang }> = ({ text, lang }) => (
  <>
    {text?.map((p, i) => (
      <p key={i}>
        <Md lang={lang}>{p}</Md>
      </p>
    ))}
  </>
)

/** The first button is filled, the others outlined. */
export const Buttons: React.FC<{ actions?: Action[]; lang: Lang }> = ({ actions, lang }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i ? 'btn btn-line' : 'btn'} href={a.href} key={a.href} lang={lang}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null
