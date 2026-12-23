import Link from 'next/link'
import React from 'react'
import { type Lang, ui } from '@/i18n'
import type { Action } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Browsers break "într-o" after the hyphen; a word joiner keeps short pairs together.
 *  Short references ("nr. 25", "24 de ore") stay on one line. */
export const joined = (s: string) =>
  s
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    // Not inside an address: only the word itself.
    .replace(/(?<![\p{L}\d])([Ee])-(?=mail(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(\d) (de) (?=ore)/g, '$1\u00a0$2\u00a0')
    .replace(/(\d) (?=(?:ore|hours)(?!\p{L}))/gu, '$1\u00a0')
    .replace(/((?:[Ss]ector(?:ul)?|nr\.|[Nn]r\.|[Nn]o\.)) (?=\d)/g, '$1\u00a0')

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ lang: Lang; href: string; className?: string; children: React.ReactNode }> = ({ lang, href, className, children }) =>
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
            {'\u2060\u00a0↗'}
          </span>
          <span className="sr"> ({ui[lang].menu.external})</span>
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
