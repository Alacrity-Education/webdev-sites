import Link from 'next/link'
import React from 'react'
import { T } from '@/i18n'
import type { Action, Lang } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Browsers break "într-o" and "12-től" after the hyphen; a word joiner keeps them together.
 *  Numbers stay on one line with their unit, and "nr." with its number. */
export const joined = (s: string) =>
  s
    .replace(/([\p{L}\d])-(?=\p{L}{1,4}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(\d) (?=(?:mm|cm|m²|darab|db|bucăți|raklap|paleți|szám)(?!\p{L}))/gu, '$1\u00a0')
    .replace(/(\d) × (?=\d)/g, '$1\u00a0×\u00a0')
    .replace(/((?:[Nn]r\.|Str\.|kb\.)) (?=[\d\p{L}])/gu, '$1\u00a0')

/** A link. Addresses on other sites get an arrow and a hidden note. A link to a #section loads the page anew:
 *  Next's own links do not set :target, which marks the chosen row of a table. */
export const A: React.FC<{ href: string; className?: string; lang?: Lang; children: React.ReactNode }> = ({ href, className, lang = 'hu', children }) =>
  href.startsWith('/') && !href.includes('#') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {children}
      {/^https?:/.test(href) && (
        <>
          <span aria-hidden="true" className="ext">
            {'\u2060\u00a0↗'}
          </span>
          <span className="sr"> ({T[lang].external})</span>
        </>
      )}
    </a>
  )

export const Md: React.FC<{ children: string; lang?: Lang }> = ({ children, lang }) => {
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

/** A list; items that start with "1. " make a numbered one. */
export const List: React.FC<{ items: string[]; lang?: Lang }> = ({ items, lang }) => {
  const numbered = items[0]!.startsWith('1. ')
  const Tag = numbered ? 'ol' : 'ul'
  return (
    <Tag className={numbered ? 'steps' : 'bullets'}>
      {items.map((l, i) => (
        <li key={i}>
          <Md lang={lang}>{numbered ? l.replace(/^\d+\. /, '') : l}</Md>
        </li>
      ))}
    </Tag>
  )
}

/** Paragraphs, with an optional list after them. */
export const Paragraphs: React.FC<{ text?: string[]; list?: string[]; lang?: Lang }> = ({ text, list, lang }) => (
  <>
    {text?.map((p, i) => (
      <p key={i}>
        <Md lang={lang}>{p}</Md>
      </p>
    ))}
    {list && <List items={list} lang={lang} />}
  </>
)

/** The first button is filled, the others outlined. */
export const Buttons: React.FC<{ actions?: Action[]; lang?: Lang }> = ({ actions, lang }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i ? 'btn btn-line' : 'btn'} href={a.href} key={a.href} lang={lang}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null
