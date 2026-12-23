import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'
import { tel } from '@/utilities/phone'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

const UNITS = 'ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie|lei|mm|ani?|zile|ședințe|minute'

/** Browsers break "într-o" and "Ioan-ul" after the hyphen; a word joiner keeps short pairs together.
    A number stays on one line with its month or unit, and so do hours such as 8:00–13:00. */
export const joined = (s: string) =>
  s.replace(/nr\. (?=\d)/g, 'nr.\u00a0').replace(/(\d|\p{L})–(?=[\d\p{L}])/gu, '$1\u2060–\u2060').replace(/(luni|marți|miercuri|joi|vineri) (?=\d)/gi, '$1\u00a0').replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060').replace(new RegExp(`(\\d) (?=(?:${UNITS})(?!\\p{L}))`, 'gu'), '$1\u00a0')

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, className, children }) =>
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

/** The first button is filled, the others outlined; `outlined` makes all of them so. */
export const Buttons: React.FC<{ actions?: Action[]; outlined?: boolean }> = ({ actions, outlined }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i || outlined ? 'btn btn-line' : 'btn'} href={a.href} key={a.href}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null
