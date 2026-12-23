import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'
import { tel } from '@/utilities/phone'

/** Text from the content files: **bold**, _title in English_ and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|(?<![\p{L}\p{N}])_([^_]+)_/gu

/** Codes of standards ("IPC/WHMA-A-620", "J-STD-001H"), phone numbers and the firm's name stay on one line. */
const WHOLE = /((?:IPC[ /-]*)?(?:[A-Z]+-)*[A-Z]*-?\d[\dA-Z]*(?:[/-][\dA-Z]+)+|IPC[ -][A-Z\d][A-Z\d./-]*\d[A-Z\d./-]*|IPC\/WHMA-A-620[A-Z]?|J-STD-\d+[A-Z]?|07\d\d \d{3} \d{3}|L&G Advice Serv|e-mail(?:ul)?)/g

const spaced = (s: string) => s.replace(/(nr\.|Str\.|\d) (?=\d|zile|ani|septembrie|noiembrie|MB|KB|RO)/g, '$1\u00a0')

export const T: React.FC<{ children: string }> = ({ children }) => (
  <>
    {children.split(WHOLE).map((part, i) =>
      i % 2 ? (
        <span className="nb" key={i}>
          {part}
        </span>
      ) : (
        spaced(part)
      ),
    )}
  </>
)

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, className, children }) =>
  href.startsWith('/') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href.startsWith('tel:') ? tel(href) : href}>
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
    if (m.index > last) out.push(<T key={`t${last}`}>{children.slice(last, m.index)}</T>)
    out.push(
      m[1] ? (
        <strong key={m.index}>
          <T>{m[1]}</T>
        </strong>
      ) : m[4] ? (
        <i key={m.index} lang="en">
          <T>{m[4]}</T>
        </i>
      ) : (
        <A href={m[3]!} key={m.index}>
          <T>{m[2]!}</T>
        </A>
      ),
    )
    last = m.index + m[0].length
  }
  out.push(<T key="end">{children.slice(last)}</T>)
  return <>{out}</>
}

/** The first button is filled, the others outlined. */
export const Buttons: React.FC<{ actions?: Action[] }> = ({ actions }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i ? 'btn btn-line' : 'btn'} href={a.href} key={a.href}>
          <T>{a.label}</T>
        </A>
      ))}
    </p>
  ) : null
