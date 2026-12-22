import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'
import { offerHref } from '@/utilities/offer'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Browsers break "într-o" after the hyphen; a word joiner keeps short pairs together.
 *  Dates ("22 decembrie") and short references ("Sector 1", "nr. 49") stay on one line. */
export const joined = (s: string) =>
  s
    .replace(/(?<!\p{L})([QD])-(?=\p{L})/gu, '$1-\u2060')
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(\d) (?=(?:ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)(?!\p{L}))/gu, '$1\u00a0')
    .replace(/(\d) (?=(?:mm|m|kN|MB|V|metri)(?!\p{L}))/gu, '$1\u00a0')
    .replace(/((?:[Ss]ector|nr\.|MOD|AISI)) (?=\d)/g, '$1\u00a0')

/** The mark of a link to another site: an arrow, and a note for screen readers. */
export const External: React.FC = () => (
  <>
    <span aria-hidden="true" className="ext">
      {'\u2060\u00a0↗'}
    </span>
    <span className="sr"> (pe alt site)</span>
  </>
)

/** A link; plain when it leads to a part of a page, so the browser marks that part (:target). Addresses on other sites are marked, unless `bare`: then the caller places the mark. */
export const A: React.FC<{ href: string; className?: string; bare?: boolean; children: React.ReactNode }> = ({ href, className, bare, children }) =>
  href.startsWith('/') && !href.includes('#') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {/^https?:/.test(href) && !bare ? (
        <span>
          {children}
          <External />
        </span>
      ) : (
        children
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

/** The first button is filled, the others outlined; `quiet` outlines them all, for buttons further down a page. The address "oferta" opens the e-mail with the offer questions. */
export const Buttons: React.FC<{ actions?: Action[]; quiet?: boolean }> = ({ actions, quiet }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i || quiet ? 'btn btn-line' : 'btn'} href={a.href === 'oferta' ? offerHref() : a.href} key={a.href}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null
