'use client'

import { usePathname } from 'next/navigation'

import { HOME, T, type Lang } from '@/lib/i18n'

/** Leads to the same page in the other language, or to its home page. */
export const LangSwitch = ({ lang, pairs }: { lang: Lang; pairs: Record<Lang, string>[] }) => {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  const to: Lang = lang === 'hu' ? 'ro' : 'hu'
  return (
    <a className="lang" href={pairs.find((p) => p[lang] === path)?.[to] ?? HOME[to]} hrefLang={to} lang={to}>
      {T[lang].other}
    </a>
  )
}
