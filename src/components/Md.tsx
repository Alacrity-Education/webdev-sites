import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'
import { tel } from '@/utilities/phone'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Keeps together what a line must not split: "a-ți", "2-3 luni", "nr. 20", "17 iunie". */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(\p{N})-(?=\p{N})/gu, '$1-\u2060')
    .replace(/(nr\.|bl\.|sc\.|ap\.|\d) (?=[\dA]|minute|balanțe)/g, '$1\u00a0')
    .replace(/\b(?:e-(?=mail)|cash-(?=flow)|financiar-(?=contabil)|flow-(?=ului))/gi, '$&\u2060')

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({
  href,
  className,
  children,
}) =>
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
            {'\u2060\u00a0↗'}
          </span>
          <span className="sr"> (pe alt site)</span>
        </>
      )}
    </a>
  )

export const Md: React.FC<{ children: string }> = ({ children }) => {
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of children.matchAll(TOKEN)) {
    if (m.index > last) out.push(joined(children.slice(last, m.index)))
    out.push(
      m[1] ? (
        <strong key={m.index}>{joined(m[1])}</strong>
      ) : (
        <A href={m[3]!} key={m.index}>
          {joined(m[2]!)}
        </A>
      ),
    )
    last = m.index + m[0].length
  }
  out.push(joined(children.slice(last)))
  return <>{out}</>
}

export const Paragraphs: React.FC<{ text?: string[] }> = ({ text }) => (
  <>
    {text?.map((p, i) => (
      <p key={i}>
        <Md>{p}</Md>
      </p>
    ))}
  </>
)

/** Calling and asking for an offer are filled; every other button is outlined. */
const main = (href: string) => href.startsWith('tel:') || href === '/contact'

export const Buttons: React.FC<{ actions?: Action[] }> = ({ actions }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a) => (
        <A className={main(a.href) ? 'btn' : 'btn btn-line'} href={a.href} key={a.href}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null
