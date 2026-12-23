import React from 'react'
import type { Action } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Browsers break "într-o" after the hyphen; a word joiner keeps short pairs together.
 *  Numbers stay with their unit ("16 cm", "20 000 m³"), and "Nr. 26C" stays on one line. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-⁠')
    .replace(/(\d) (?=(?:\d{3}|cm|mm|m|m³|м³|см|м)(?![\p{L}\d]))/gu, '$1 ')
    .replace(/((?:nr\.|EN|ISO|OT|AT|AF)) (?=\d)/gi, '$1 ')

export const Md: React.FC<{ children: string }> = ({ children }) => {
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of children.matchAll(TOKEN)) {
    if (m.index > last) out.push(joined(children.slice(last, m.index)))
    out.push(
      m[1] ? (
        <strong key={m.index}>{joined(m[1])}</strong>
      ) : (
        <a href={m[3]!} key={m.index}>
          {joined(m[2]!)}
        </a>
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

export const Bullets: React.FC<{ list?: string[] }> = ({ list }) =>
  list?.length ? (
    <ul className="bullets">
      {list.map((l) => (
        <li key={l}>
          <Md>{l}</Md>
        </li>
      ))}
    </ul>
  ) : null

/** The first button is filled, the others outlined. */
export const Buttons: React.FC<{ actions?: Action[] }> = ({ actions }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <a className={i ? 'btn btn-line' : 'btn'} href={a.href} key={a.href}>
          {a.label}
        </a>
      ))}
    </p>
  ) : null

/** A link to another website: an arrow, and a note for screen readers. */
export const Ext: React.FC<{ href: string; note: string; children: React.ReactNode }> = ({ href, note, children }) => (
  <a href={href}>
    {children}
    <span aria-hidden="true">{'⁠ ↗'}</span>
    <span className="sr"> ({note})</span>
  </a>
)
