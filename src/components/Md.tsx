import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'
import { External } from './External'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({
  href,
  className,
  children,
}) =>
  href.startsWith('/') && !/\.\w{2,4}$/.test(href) ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
      {/^https?:/.test(href) && <External />}
    </a>
  )

export const Md: React.FC<{ children: string }> = ({ children }) => {
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of children.matchAll(TOKEN)) {
    if (m.index > last) out.push(children.slice(last, m.index))
    out.push(
      m[1] ? (
        <strong key={m.index}>{m[1]}</strong>
      ) : (
        <A key={m.index} href={m[3]!}>
          {m[2]}
        </A>
      ),
    )
    last = m.index + m[0].length
  }
  out.push(children.slice(last))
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

/** The first button is filled (orange with `accent`), the others outlined. */
export const Buttons: React.FC<{ actions?: Action[]; accent?: boolean }> = ({ actions, accent }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A key={a.href} href={a.href} className={`btn${i ? ' btn-line' : accent ? ' btn-accent' : ''}`}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null
