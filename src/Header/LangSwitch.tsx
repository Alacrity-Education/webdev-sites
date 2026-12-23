'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import { type Lang, PAIRS, ui } from '@/i18n'

/** Link to the same page in the other language. */
export const LangSwitch: React.FC<{ lang: Lang }> = ({ lang }) => {
  const other = lang === 'ro' ? 'en' : 'ro'
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  const href = PAIRS.find((p) => p[lang] === path)?.[other] ?? PAIRS[0]![other]
  // A plain link: the two languages have separate root layouts.
  return (
    <a className="lang" href={href} hrefLang={other} lang={other}>
      <span aria-hidden="true">{other.toUpperCase()}</span>
      <span className="sr">{ui[lang].language}</span>
    </a>
  )
}
