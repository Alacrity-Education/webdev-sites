'use client'
import { usePathname } from 'next/navigation'
import type { Lang } from '@/types'

/** Leads to the same page in the other language. */
export function LangSwitch({ lang, pages }: { lang: Lang; pages: Record<string, string> }) {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const other = lang === 'ro' ? 'en' : 'ro'
  return (
    <a className="lang" href={pages[path] ?? (lang === 'ro' ? '/en' : '/')} hrefLang={other} lang={other}>
      {lang === 'ro' ? 'English' : 'Română'}
    </a>
  )
}
