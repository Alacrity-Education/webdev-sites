import Link from 'next/link'
import React from 'react'
import type { Action, Lang } from '@/types'

/** Keeps telephone numbers, "nr. 125A", "Fabricii 125" and "Cluj-Napoca" on one line. */
export const joined = (s: string) =>
  s
    .replace(/(\+40|\d{3,4}) (?=\d{3})/g, '$1\u00a0')
    .replace(/nr\. (?=\d)/g, 'nr.\u00a0')
    .replace(/Fabricii (?=\d)/g, 'Fabricii\u00a0')
    .replace(/(Cluj|Scrieți|spuneți)-(?=\p{L})/gu, '$1-\u2060')

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; className?: string; lang?: Lang; children: React.ReactNode }> = ({ href, className, lang = 'ro', children }) =>
  href.startsWith('/') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {children}
      {/^https?:/.test(href) && (
        <>
          <span aria-hidden="true">{'\u2060\u00a0↗'}</span>
          <span className="sr">{lang === 'ro' ? ' (pe alt site)' : ' (on another website)'}</span>
        </>
      )}
    </a>
  )

/** Text from the content files, where [link](address) is a link. */
export const T: React.FC<{ children: string; lang?: Lang }> = ({ children, lang }) => (
  <>
    {children.split(/(\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
      const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part)
      return m ? (
        <A href={m[2]!} key={i} lang={lang}>
          {joined(m[1]!)}
        </A>
      ) : (
        joined(part)
      )
    })}
  </>
)

/** The first button is filled, the others outlined. */
export const Buttons: React.FC<{ actions?: Action[]; lang?: Lang }> = ({ actions, lang }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i ? 'btn btn-line' : 'btn'} href={a.href} key={a.href} lang={lang}>
          {joined(a.label)}
        </A>
      ))}
    </p>
  ) : null
