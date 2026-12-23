'use client'
import { usePathname } from 'next/navigation'
import type { Lang } from '@/types'

/** Leads to the same page in the other language. */
export function LangSwitch({ lang, pages }: { lang: Lang; pages: Record<string, string> }) {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const to = pages[path] ?? (lang === 'ro' ? '/en' : '/')
  return (
    <a className="lang" href={to} hrefLang={lang === 'ro' ? 'en' : 'ro'} lang={lang === 'ro' ? 'en' : 'ro'}>
      {lang === 'ro' ? 'English' : 'Română'}
    </a>
  )
}
