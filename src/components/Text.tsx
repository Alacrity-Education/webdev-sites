import type React from 'react'

import { checkHref } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import type { Link } from '@/lib/types'

type LinkProps = { lang: Lang; href: string; children: React.ReactNode; className?: string }

/** Plain links: the two languages have separate root layouts, so a page change is a normal load. */
export const SmartLink = ({ lang, href, children, className }: LinkProps) => (
  <a href={checkHref(href)} className={className}>
    {children}
    {href.startsWith('http') && (
      <>
        <span aria-hidden="true">{' ↗'}</span>
        <span className="sr"> ({T[lang].external})</span>
      </>
    )}
  </a>
)

/** Sizes, "± 1 cm", "nr. 761/A" and "30 lei" stay on one line; so do words with a hyphen or a range. */
const joined = (s: string) =>
  s
    .replace(/(\d) (cm|lei|lej|db|buc)(?!\p{L})/gu, '$1 $2')
    .replace(/(nr\.) (?=\d)/g, '$1 ')
    .replace(/([\p{L}\d])([-–])(?=[\p{L}\d])/gu, '$1⁠$2⁠')

/** Text with [label](href) and **bold**. */
export const Inline = ({ text, lang }: { text: string; lang: Lang }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
      if (link) return <SmartLink key={i} lang={lang} href={link[2]!}>{link[1]}</SmartLink>
      if (part.startsWith('**')) return <strong key={i}>{joined(part.slice(2, -2))}</strong>
      return joined(part)
    })}
  </>
)

export const Paragraphs = ({ text, lang }: { text: string[]; lang: Lang }) =>
  text.map((p, i) => <p key={i}><Inline lang={lang} text={p} /></p>)

export const Actions = ({ links, lang }: { links: Link[]; lang: Lang }) => (
  <p className="actions">
    {links.map((l) => <SmartLink key={l.href} lang={lang} href={l.href} className="button">{l.label}</SmartLink>)}
  </p>
)
