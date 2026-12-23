import Link from 'next/link'
import React from 'react'
import type { Action, Lang } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Browsers break "site-ul" after the hyphen; a word joiner keeps short pairs together.
 *  Figures and their units, and "nr. 11", stay on one line. */
export const joined = (s: string) =>
  s
    .replace(/\be-(?=mail)/g, 'e-\u2060')
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(\d) (?=(?:g|kg|ml|de litri|litres)(?!\p{L}))/gu, '$1\u00a0')
    .replace(/((?:nr\.|Str\.|S\.C\.)) (?=[\d\p{L}])/gu, '$1\u00a0')

const ELSEWHERE: Record<Lang, string> = { ro: 'pe alt site', en: 'on another site' }

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; lang: Lang; className?: string; children: React.ReactNode }> = ({ href, lang, className, children }) =>
  href.startsWith('/') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {children}
      {/^https?:/.test(href) && (
        <>
          <span aria-hidden="true">{'\u2060\u00a0↗'}</span>
          <span className="sr"> ({ELSEWHERE[lang]})</span>
        </>
      )}
    </a>
  )

export const Md: React.FC<{ lang: Lang; children: string }> = ({ lang, children }) => {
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

export const Paragraphs: React.FC<{ lang: Lang; text?: string[] }> = ({ lang, text }) => (
  <>
    {text?.map((p) => (
      <p key={p}>
        <Md lang={lang}>{p}</Md>
      </p>
    ))}
  </>
)

export const Bullets: React.FC<{ lang: Lang; items?: string[] }> = ({ lang, items }) =>
  items?.length ? (
    <ul className="bullets">
      {items.map((l) => (
        <li key={l}>
          <Md lang={lang}>{l}</Md>
        </li>
      ))}
    </ul>
  ) : null

/** The first button is filled, the others outlined. */
export const Buttons: React.FC<{ lang: Lang; actions?: Action[] }> = ({ lang, actions }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i ? 'btn btn-line' : 'btn'} href={a.href} key={a.href} lang={lang}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null
