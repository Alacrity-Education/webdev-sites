import type React from 'react'

import { checkHref } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import type { Link } from '@/lib/types'

type LinkProps = { lang: Lang; href: string; children: React.ReactNode; className?: string }

/** Plain links: each language has a separate root layout, so a page change is a normal load. */
export const SmartLink = ({ lang, href, children, className }: LinkProps) => (
  <a href={checkHref(href)} className={className}>
    {children}
    {href.startsWith('http') && (
      <>
        <span aria-hidden="true">{'\u00a0↗'}</span>
        <span className="sr"> ({T[lang].external})</span>
      </>
    )}
  </a>
)

/** Keeps a number with its unit, phone numbers, "6. szám", "nr. 6" and hyphenated words on one line. */
export const joined = (s: string) =>
  s
    .replace(/\b(0\d{3}) (\d{3}) (\d{3})\b/g, '$1\u00a0$2\u00a0$3')
    .replace(/(\d) (l|kW|W|kg|mm|cm|m²|m³|bar|MPa|V|K|°C|%|RON|perc|perce|szám)(?![\p{L}])/gu, '$1\u00a0$2')
    .replace(/(\d\.) (szám)/g, '$1\u00a0$2')
    .replace(/(nr\.) (?=\d)/g, '$1\u00a0')
    .replace(/Δt (?=\d)/g, 'Δt\u00a0')
    .replace(/ × /g, '\u00a0×\u00a0')
    .replace(/([\p{L}\d])([-–])(?=[\p{L}\d])/gu, '$1\u2060$2\u2060')

export const Actions = ({ links, lang }: { links: Link[]; lang: Lang }) => (
  <p className="actions">
    {links.map((l, i) => (
      <SmartLink key={l.href} lang={lang} href={l.href} className={i ? 'button' : 'button strong'}>{joined(l.label)}</SmartLink>
    ))}
  </p>
)
