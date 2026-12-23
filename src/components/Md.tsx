import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

const nbsp = ' '
/** Keeps "într-o", phone numbers, "nr. 51/A", "jud. Bihor" and "31,5 mm" on one line. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-⁠')
    .replace(/(0\d{3}) (\d{3}) (\d{3})/g, `$1${nbsp}$2${nbsp}$3`)
    .replace(/((?:nr\.|CF|DN)) (?=\d)/g, `$1${nbsp}`)
    .replace(/(jud\.) (?=\p{Lu})/gu, `$1${nbsp}`)
    .replace(/ x (?=\d)/g, `${nbsp}x${nbsp}`)
    .replace(/(\d) (?=(?:mm|km|MW|MWh|de ani)(?!\p{L}))/gu, `$1${nbsp}`)

/** A link. Addresses on other sites get an arrow and a hidden note, in the language of the page (globals.css). */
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
            {`⁠${nbsp}↗`}
          </span>
          <span className="sr elsewhere" />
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

/** "0755 013 199" as a link that dials it. */
export const Phone: React.FC<{ n: string }> = ({ n }) => <a href={`tel:+4${n.replace(/\D/g, '')}`}>{joined(n)}</a>
