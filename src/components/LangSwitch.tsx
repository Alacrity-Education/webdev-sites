'use client'
import { usePathname } from 'next/navigation'

import { paths, type Lang } from '@/site/lang'

/** Leads to the same page in the other language. */
export function LangSwitch({ lang }: { lang: Lang }) {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const page = Object.values(paths).find((p) => p[lang] === path) ?? paths.home
  return lang === 'ro' ? (
    <a className="lang" href={page.en} hrefLang="en" lang="en" aria-label="EN, this page in English">EN</a>
  ) : (
    <a className="lang" href={page.ro} hrefLang="ro" lang="ro" aria-label="RO, pagina în română">RO</a>
  )
}
