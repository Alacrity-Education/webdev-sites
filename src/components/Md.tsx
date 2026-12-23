import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Browsers break "într-o" after the hyphen; a word joiner keeps short pairs together.
 *  Short references ("nr. 5", "(UE) 848") and codes ("RO-ECO-022") stay on one line. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(nr\.) (?=\d)/g, '$1\u00a0')
    .replace(/(\(UE\)) (?=\d)/g, '$1\u00a0')
    .replace(/(\p{Lu})-(?=\d)/gu, '$1-\u2060')
    .replace(/\b(EN|ISO|ON|SM|PR|OV|NB) (?=\d)/g, '$1\u00a0')
    .replace(/\bSR (?=EN|ISO|\d)/g, 'SR\u00a0')
    .replace(/\b(\d{1,2}) (?=(ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie|zile|luni|ani|November|December)\b)/g, '$1\u00a0')
    .replace(/(\d)-(?=\d)/g, '$1-\u2060')

const isFile = (href: string) => /\.(pdf|rtf)$/i.test(href)

/** A link. Pages on other sites get an arrow; documents do not, their type is written beside them. */
export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, className, children }) =>
  href.startsWith('/') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {/* One element, so that in a button the arrow stays next to the last word. */}
      <span>
        {children}
        {/^https?:/.test(href) && !isFile(href) && (
          <span aria-hidden="true" className="ext">
            {'\u2060\u00a0↗'}
          </span>
        )}
      </span>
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
          {a.label}
        </A>
      ))}
    </p>
  ) : null
