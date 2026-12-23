import React from 'react'
import type { Action, Strings } from '@/types'
import { tel } from '@/utilities/phone'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Keeps together what a line must not split: "T.V.A.-ului", "nr. 15", "12 octombrie", phone numbers. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/\be-(?=mail)/gi, '$&\u2060')
    .replace(/(nr\.|no\.|n\.|n°|\d) (?=\d)/g, '$1\u00a0')
    .replace(/(\d+) de (?=ani)/g, '$1\u00a0de\u00a0')
    .replace(/(\d{1,2}) (?=(?:octo|otto|Octo|ani\b|anni\b|ans\b|years))/g, '$1\u00a0')

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; className?: string; t: Strings; children: React.ReactNode }> = ({ href, className, t, children }) => (
  <a className={className} href={href.startsWith('tel:') ? tel(href) : href}>
    {children}
    {/^https?:/.test(href) && (
      <>
        <span aria-hidden="true" className="ext">
          {'\u2060\u00a0↗'}
        </span>
        <span className="sr"> ({t.external})</span>
      </>
    )}
  </a>
)

export const Md: React.FC<{ children: string; t: Strings }> = ({ children, t }) => {
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of children.matchAll(TOKEN)) {
    if (m.index > last) out.push(joined(children.slice(last, m.index)))
    out.push(
      m[1] ? (
        <strong key={m.index}>{joined(m[1])}</strong>
      ) : (
        <A href={m[3]!} key={m.index} t={t}>
          {joined(m[2]!)}
        </A>
      ),
    )
    last = m.index + m[0].length
  }
  out.push(joined(children.slice(last)))
  return <>{out}</>
}

/** The first button is filled, the others outlined. */
export const Buttons: React.FC<{ actions?: Action[]; t: Strings }> = ({ actions, t }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i ? 'btn btn-line' : 'btn'} href={a.href} key={a.href} t={t}>
          {joined(a.label)}
        </A>
      ))}
    </p>
  ) : null
