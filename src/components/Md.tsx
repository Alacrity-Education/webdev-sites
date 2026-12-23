import React from 'react'
import type { Action, Lang } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Keeps figures with their units, "nr. 21" and short hyphenated pairs on one line. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(\d) (?=(?:kVA|kW|MW|MVA|kV|V|mA|Hz|mm|rpm|rot\/min)(?!\p{L}))/gu, '$1\u00a0')
    .replace(/((?:Sector|sector|nr\.|no\.|clasa|class|IP)) (?=[\dF])/g, '$1\u00a0')

export const A: React.FC<{ href: string; lang: Lang; className?: string; children: React.ReactNode }> = ({ href, lang, className, children }) => (
  <a className={className} href={href}>
    {children}
    {/^https?:/.test(href) && (
      <>
        <span aria-hidden="true" className="ext">
          {'\u2060\u00a0↗'}
        </span>
        <span className="sr">{lang === 'en' ? ' (another site)' : ' (pe alt site)'}</span>
      </>
    )}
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
    {text?.map((p) => (
      <p key={p}>
        <Md lang={lang}>{p}</Md>
      </p>
    ))}
  </>
)

export const List: React.FC<{ items?: string[]; lang: Lang }> = ({ items, lang }) =>
  items?.length ? (
    <ul className="dots">
      {items.map((l) => (
        <li key={l}>
          <Md lang={lang}>{l}</Md>
        </li>
      ))}
    </ul>
  ) : null

export const More: React.FC<{ links?: Action[]; lang: Lang }> = ({ links, lang }) => (
  <>
    {links?.map((l) => (
      <p key={l.href}>
        <A className="more" href={l.href} lang={lang}>
          {l.label}
        </A>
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
