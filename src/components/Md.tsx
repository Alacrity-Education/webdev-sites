import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Browsers break "într-o" and similar pairs after the hyphen; a word joiner keeps short pairs together.
 *  Numbers keep their unit ("400 m") and model names stay whole ("SH-02"). Dates ("22 decembrie") and short references ("nr. 42A") stay on one line. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(\d) (?=(?:ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)(?!\p{L}))/gu, '$1\u00a0')
    .replace(/((?:nr\.|art\.)) (?=\d)/g, '$1\u00a0')
    .replace(/(\d) (?=(?:mm|m|V|A|W|dB|kg|GB|TB|lei|luni|zile|zone|°C)(?![\p{L}\d]))/gu, '$1\u00a0')
    .replace(/([\p{L}\d])-(?=\d)/gu, '$1-\u2060')
    .replace(/e-mail/g, 'e-\u2060mail')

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
    {text?.map((p, i) => (
      <p key={i}>
        <Md>{p}</Md>
      </p>
    ))}
  </>
)

/** The phone button is filled, the others outlined. */
export const Buttons: React.FC<{ actions?: Action[] }> = ({ actions }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a) => (
        <A className={a.href.startsWith('tel:') ? 'btn' : 'btn btn-line'} href={a.href} key={a.href}>
          {joined(a.label)}
        </A>
      ))}
    </p>
  ) : null

export const Bullets: React.FC<{ list: string[] }> = ({ list }) => (
  <ul className="bullets">
    {list.map((l) => (
      <li key={l}>
        <Md>{l}</Md>
      </li>
    ))}
  </ul>
)
