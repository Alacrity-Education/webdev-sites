import Link from 'next/link'
import React from 'react'
import type { Action, Lang } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** A word joiner keeps "ne-am" together; dates and "nr. 38/L" stay on one line. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-⁠')
    .replace(/(\d) (?=(?:ianuarie|martie|January|March)(?!\p{L}))/gu, '$1 ')
    .replace(/((?:nr\.|jud\.|no\.)) (?=[\dA-Z])/g, '$1 ')

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; className?: string; lang?: Lang; children: React.ReactNode }> = ({ href, className, lang = 'ro', children }) =>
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
          <span className="sr"> ({lang === 'en' ? 'on another site' : 'pe alt site'})</span>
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

export const Paragraphs: React.FC<{ text?: string[]; lang?: Lang }> = ({ text, lang }) => (
  <>
    {text?.map((p, i) => (
      <p key={i}>
        <Md lang={lang}>{p}</Md>
      </p>
    ))}
  </>
)

/** The first button is filled, the others outlined. `quiet`: all outlined. */
export const Buttons: React.FC<{ actions?: Action[]; quiet?: boolean; lang?: Lang }> = ({ actions, quiet, lang }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i || quiet ? 'btn btn-line' : 'btn'} href={a.href} key={a.href} lang={lang}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null
