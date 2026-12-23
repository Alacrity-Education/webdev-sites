'use client'
import { usePathname } from 'next/navigation'
import { ROUTES } from '@/routes'
import type { Lang } from '@/types'

/** Leads to the same page in the other language. */
export function LangSwitch({ lang }: { lang: Lang }) {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  const other = lang === 'ro' ? 'en' : 'ro'
  const page = Object.values(ROUTES).find((r) => r[lang] === path) ?? ROUTES.home
  return (
    <a className="lang" href={page[other]} hrefLang={other} lang={other}>
      {other === 'en' ? 'English' : 'Română'}
    </a>
  )
}
