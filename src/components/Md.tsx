import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'

/** Keeps "Quick-Bind" on one line, and "nr. 250" and "Sector 3" too. */
export const T: React.FC<{ children: string }> = ({ children }) => (
  <>
    {children
      .replace(/((?:Sector|nr\.|Bd\.)) (?=\S)/g, '$1 ')
      .split(/(Quick-Binds?)/)
      .map((s, i) => (i % 2 ? <span className="nb" key={i}>{s}</span> : s))}
  </>
)

export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, className, children }) =>
  href.startsWith('/') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {children}
    </a>
  )

export const Paragraphs: React.FC<{ text?: string[] }> = ({ text }) => (
  <>
    {text?.map((p) => (
      <p key={p}>
        <T>{p}</T>
      </p>
    ))}
  </>
)

/** The first button is filled, the others outlined. `quiet`: all outlined. */
export const Buttons: React.FC<{ actions?: Action[]; quiet?: boolean }> = ({ actions, quiet }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i || quiet ? 'btn btn-line' : 'btn'} href={a.href} key={a.href}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null
