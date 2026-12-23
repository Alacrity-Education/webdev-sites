import Link from 'next/link'
import React from 'react'
import { T } from '@/site/strings'
import type { Action, Lang } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Keeps together what a line break would spoil: "într-o", "5 kg", "nr. 31", "5-24" and phone numbers. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(\d)([-–])(?=\d)/g, '$1\u2060$2\u2060')
    .replace(/(\d) (?=(?:kg|g|ml|l|cc)(?!\p{L}))/gu, '$1\u00a0')
    .replace(/(nr\.|stand) (?=\d)/g, '$1\u00a0')
    .replace(/(\d{3}) (\d{3}) (\d{2}) (\d{2})/g, '$1\u00a0$2\u00a0$3\u00a0$4')

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; lang: Lang; className?: string; children: React.ReactNode }> = ({
  href,
  lang,
  className,
  children,
}) =>
  href.startsWith('/') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {children}
      {/^https?:/.test(href) && (
        <>
          <span aria-hidden="true">{'⁠ ↗'}</span>
          <span className="sr"> ({T[lang].external})</span>
        </>
      )}
    </a>
  )

export const Md: React.FC<{ children: string; lang: Lang }> = ({ children, lang }) => {
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of children.matchAll(TOKEN)) {
    if (m.index > last) out.push(joined(children.slice(last, m.index)))
    out.push(
      m[1] ? (
        <strong key={m.index}>{joined(m[1])}</strong>
      ) : (
        <A href={m[3]!} key={m.index} lang={lang}>
          {joined(m[2]!)}
        </A>
      ),
    )
    last = m.index + m[0].length
  }
  out.push(joined(children.slice(last)))
  return <>{out}</>
}

export const Paragraphs: React.FC<{ text?: string[]; lang: Lang }> = ({ text, lang }) => (
  <>
    {text?.map((p) => (
      <p key={p}>
        <Md lang={lang}>{p}</Md>
      </p>
    ))}
  </>
)

/** The first button is filled, the others outlined. */
export const Buttons: React.FC<{ actions?: Action[]; lang: Lang }> = ({ actions, lang }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i ? 'btn btn-line' : 'btn'} href={a.href} key={a.href} lang={lang}>
          {joined(a.label)}
        </A>
      ))}
    </p>
  ) : null
