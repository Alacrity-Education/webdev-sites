import Link from 'next/link'
import React from 'react'
import { t } from '@/i18n'
import type { Action, Lang } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Browsers break "vis-a-vis" after the hyphen; a word joiner keeps short pairs together.
 *  Dates, "nr. 73", figures and their units stay on one line. */
export const joined = (s: string) =>
  s
    .replace(/vis-a-vis/g, 'vis-⁠a-⁠vis')
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-⁠')
    .replace(/(\d) (?=(?:ianuarie|decembrie|December|g|kg|l|litru|litre|kcal|kJ|mp|%)(?![\p{L}\d]))/gu, '$1 ')
    .replace(/((?:nr\.|str\.|Str\.)) (?=[\p{L}\d])/gu, '$1 ')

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
          <span aria-hidden="true" className="ext">
            {'\u2060\u00a0↗'}
          </span>
          <span className="sr"> ({t(lang).external})</span>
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
    {text?.map((p, i) => (
      <p key={i}>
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
