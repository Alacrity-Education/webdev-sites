import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Browsers break "într-o" after the hyphen; a word joiner keeps short pairs together.
 *  Quantities ("75 L"), intervals, dates and short references ("nr. 49") stay on one line. */
export const joined = (s: string) =>
  s
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(?<!\d)(0\d{3}) (\d{3}) (\d{3})(?!\d)/g, '$1\u00a0$2\u00a0$3')
    // Not inside an address: only the word itself.
    .replace(/(?<![\p{L}\d])([Ee])-(?=mail(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(\d) (?=(?:cm|mm|m|kg|kcal|L|mc|g|litri|metri|ori|x|persoane)(?![\p{L}]))/gu, '$1\u00a0')
    .replace(/(\d) (?=(?:ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)(?!\p{L}))/gu, '$1\u00a0')
    .replace(/((?:nr\.|Nr\.|x|circa)) (?=\d)/g, '$1\u00a0')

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
    {text?.map((p) => (
      <p key={p}>
        <Md>{p}</Md>
      </p>
    ))}
  </>
)

/** The first button is filled, the others outlined. */
export const Buttons: React.FC<{ actions?: Action[] }> = ({ actions }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i ? 'btn btn-line' : 'btn'} href={a.href} key={a.href}>
          {joined(a.label)}
        </A>
      ))}
    </p>
  ) : null
