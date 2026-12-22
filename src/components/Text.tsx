import React from 'react'

import { checkHref } from '@/data'
import { keepDates, type Lang } from '@/lib/i18n'
import type { BodyPart, LinkItem } from '@/lib/types'
import { External } from './External'

type LinkProps = { lang: Lang; href: string; children: React.ReactNode; className?: string }

/** Plain links: the languages have separate root layouts, so a page change is a normal load. */
export const SmartLink = ({ lang, href, children, className }: LinkProps) => (
  <a href={checkHref(href)} className={className}>
    {href.startsWith('http') ? <External lang={lang}>{children}</External> : children}
  </a>
)

/**
 * Browsers break "Alege-ți" and "2022-ben" after the hyphen; a word joiner keeps such short endings
 * whole, and "8–16" too. Long compounds such as "dokumentumfilm-szemle" may still break.
 */
export const joined = (s: string) =>
  keepDates(s)
    .replace(/([\p{L}\d]+)-(?=(\p{L}+))/gu, (m, a: string, b: string) => (Math.min(a.length, b.length) <= 4 ? `${a}\u2060-\u2060` : m))
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')

/** Text with [label](href), **bold** and _italic_. */
export const Inline = ({ text, lang }: { text: string; lang: Lang }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|(?<![\w/])_[^_]+_(?!\w))/g).map((part, i) => {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
      if (link) return <SmartLink key={i} lang={lang} href={link[2]!}>{link[1]}</SmartLink>
      if (/^\*\*.+\*\*$/.test(part)) return <strong key={i}>{joined(part.slice(2, -2))}</strong>
      if (/^_.+_$/.test(part)) return <em key={i}>{joined(part.slice(1, -1))}</em>
      return joined(part)
    })}
  </>
)

export const Body = ({ parts, lang }: { parts: BodyPart[]; lang: Lang }) => (
  <>
    {parts.map((p, i) => {
      if (typeof p === 'string') return <p key={i}><Inline lang={lang} text={p} /></p>
      if ('h' in p) return <h3 key={i}>{joined(p.h)}</h3>
      return <ul key={i}>{p.list.map((t, j) => <li key={j}><Inline lang={lang} text={t} /></li>)}</ul>
    })}
  </>
)

export const Links = ({ links, lang }: { links?: LinkItem[]; lang: Lang }) =>
  links?.length ? (
    <p className="links">
      {links.map((l) => <SmartLink key={l.href + l.label} lang={lang} href={l.href} className="button">{l.label}</SmartLink>)}
    </p>
  ) : null
