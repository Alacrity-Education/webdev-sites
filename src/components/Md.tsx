import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Browsers break "într-o" and "site-ul" after the hyphen; a word joiner keeps short pairs together.
 *  Short references ("nr. 5"), ranges ("0-10"), figures and their units stay on one line. */
export const joined = (s: string) =>
  s
    .replace(/Lang & Sin/g, 'Lang\u00a0&\u00a0Sin')
    .replace(/(?<!\p{L})(\p{Lu}{1,3})-(?=[\p{Lu}\d])/gu, '$1-\u2060')
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(\d) (?=(?:mm|m|kg|t|tone|kN|kW|CP|l|bari|lovituri|scule|curse)(?!\p{L}))/gu, '$1\u00a0')
    .replace(/(\d)([-–])(?=\d)/g, '$1\u2060$2\u2060')
    .replace(/(\d) × (?=[\dØ])/g, '$1\u00a0×\u00a0')
    .replace(/Ø (?=\d)/g, 'Ø\u00a0')
    .replace(/((?:nr\.|ap\.|bl\.|Flex|Digibend|TS|D|Shear|Brake)) (?=\d)/g, '$1\u00a0')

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

/** The same text without marks, for attributes. */
export const plain = (s: string) => s.replace(TOKEN, (_, bold, label) => bold ?? label)

export const Paragraphs: React.FC<{ text?: string[] }> = ({ text }) => (
  <>
    {text?.map((p, i) => (
      <p key={i}>
        <Md>{p}</Md>
      </p>
    ))}
  </>
)

/** The first button is filled, the others outlined; `plain` outlines them all. */
export const Buttons: React.FC<{ actions?: Action[]; plain?: boolean }> = ({ actions, plain }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i || plain ? 'btn btn-line' : 'btn'} href={a.href} key={a.href}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null
