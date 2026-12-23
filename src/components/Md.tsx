import React from 'react'
import type { Action, Lang } from '@/types'
import { T } from '@/utilities/labels'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Browsers break "într-o" after the hyphen; a word joiner keeps it together. Numbers stay beside their unit. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(\d) (?=(?:mm|cm|mp|m²|kg|g\/mp|g\/m²|lei|luni|grame|°C|dB|V|MK)(?!\p{L}))/gu, '$1\u00a0')
    .replace(/((?:EN|ISO|nr\.|str\.)) (?=[\d\p{Lu}])/gu, '$1\u00a0')

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; lang: Lang; className?: string; children: React.ReactNode }> = ({ href, lang, className, children }) => (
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
