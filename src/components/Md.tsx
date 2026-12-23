import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Browsers break "într-o" after the hyphen; a word joiner keeps short pairs together.
 *  "nr. 65", "Synego 80" and numbers with their unit stay on one line. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,4}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(\d)([-/])(?=\d)/g, '$1$2\u2060')
    .replace(/(\d) (?=(?:mm|dB|W\/m²K|m³|°C|camere|de culori)(?!\p{L}))/gu, '$1 ')
    .replace(/(0\d{3}) (\d{3}) (\d{3})/g, '$1\u00a0$2\u00a0$3')
    .replace(/((?:nr\.|jud\.|str\.|(?<!\p{L})(?:Design|Synego|Alumil|clasa))) (?=[\d\p{Lu}])/gu, '$1 ')

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, className, children }) =>
  href.startsWith('/') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {children}
      {/^https?:/.test(href) && (
        <>
          <span aria-hidden="true" className="ext">
            {'⁠ ↗'}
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

/** A list; items that start with "1. " make a numbered one. */
export const List: React.FC<{ items: string[] }> = ({ items }) => {
  const numbered = items[0]!.startsWith('1. ')
  const Tag = numbered ? 'ol' : 'ul'
  return (
    <Tag className={numbered ? 'steps' : 'bullets'}>
      {items.map((l, i) => (
        <li key={i}>
          <Md>{numbered ? l.replace(/^\d+\. /, '') : l}</Md>
        </li>
      ))}
    </Tag>
  )
}

/** Paragraphs, with an optional list after them. */
export const Paragraphs: React.FC<{ text?: string[]; list?: string[] }> = ({ text, list }) => (
  <>
    {text?.map((p, i) => (
      <p key={i}>
        <Md>{p}</Md>
      </p>
    ))}
    {list && <List items={list} />}
  </>
)

/** Only the first button that leads to an action (phone, e-mail) is filled. Links to pages here are outlined. */
export const Buttons: React.FC<{ actions?: Action[] }> = ({ actions }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i || a.quiet || a.href.startsWith('/') ? 'btn btn-line' : 'btn'} href={a.href} key={a.href}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null
