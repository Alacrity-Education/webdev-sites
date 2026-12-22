import Link from 'next/link'
import React from 'react'
import { T } from '@/site/strings'
import type { Action, Lang } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Keeps together what a line break would spoil: "într-o", "5 kg", "nr. 99", phone numbers, French punctuation. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-⁠')
    .replace(/(\d) (?=(?:kg|mm|°C|ore|zile|tone|ani|hours|days|tonnes|years|heures|jours|ans|decembrie|December|décembre)(?!\p{L}))/gu, '$1 ')
    .replace(/(nr\.) (?=\d)/g, '$1 ')
    .replace(/\+40 265 580 036/g, '+40 265 580 036')
    .replace(/ (?=[:;?!»])/g, ' ')
    .replace(/« /g, '« ')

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
