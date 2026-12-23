import React from 'react'
import { type Lang, T } from '@/i18n'
import type { Action } from '@/types'
import { tel } from '@/utilities/phone'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

const MONTHS = 'ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie|January|February|March|April|May|June|July|August|September|October|November|December|Januar|Februar|März|Mai|Juni|Juli|Oktober|Dezember'

/** Keeps together what a line must not split: "într-o", "nr. 29", "Sector 4", "15 aprilie", "1.000 lei". */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/\be-(?=mail)/gi, '$&\u2060')
    .replace(/([Nn]r\.|no\.|birou|office|Büro|OUG|EO|DV|Legea|Law|Gesetz) (?=\d)/g, '$1\u00a0')
    .replace(/Herlan & Associates/g, 'Herlan\u00a0& Associates')
    .replace(new RegExp(`(\\d\\.?) (?=de ani\\b|de ore\\b|ore\\b|(?:${MONTHS})\\b)`, 'g'), '$1\u00a0')
    .replace(new RegExp(`(${MONTHS}) (?=\\d{4})`, 'g'), '$1\u00a0')

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; lang?: Lang; className?: string; children: React.ReactNode }> = ({ href, lang = 'ro', className, children }) => (
  <a className={className} href={href.startsWith('tel:') ? tel(href) : href}>
    {children}
    {/^https?:/.test(href) && (
      <>
        <span aria-hidden="true" className="ext">
          {'\u2060\u00a0↗'}
        </span>
        <span className="sr"> ({T[lang].menu.external})</span>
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
