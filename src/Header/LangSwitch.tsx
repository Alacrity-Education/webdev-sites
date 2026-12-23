'use client'
import { usePathname } from 'next/navigation'
import type { Lang } from '@/types'

/** Leads to the same page in the other language. */
export function LangSwitch({ lang, pairs }: { lang: Lang; pairs: Record<string, string> }) {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  const other = lang === 'ro' ? 'en' : 'ro'
  return (
    <a className="lang" href={pairs[path] ?? (other === 'en' ? '/en' : '/')} hrefLang={other} lang={other}>
      {other === 'en' ? 'English' : 'Română'}
    </a>
  )
}
