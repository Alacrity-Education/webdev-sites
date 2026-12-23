'use client'

import { usePathname } from 'next/navigation'

import { PAGES, PATHS, type Lang } from '@/lib/i18n'

const NAME: Record<Lang, string> = { hu: 'Magyar', ro: 'Română' }

/** Leads to the same page in the other language. */
export const LangSwitch = ({ lang, short }: { lang: Lang; short?: boolean }) => {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  const to: Lang = lang === 'hu' ? 'ro' : 'hu'
  const page = PAGES.find((p) => PATHS[p][lang] === path) ?? 'home'
  return (
    <a className="lang" href={PATHS[page][to]} hrefLang={to} lang={to} aria-label={short ? NAME[to] : undefined}>
      {short ? to.toUpperCase() : NAME[to]}
    </a>
  )
}
