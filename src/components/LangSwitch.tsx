'use client'
import { usePathname } from 'next/navigation'

import { type Lang, type PageId, pages } from '@/site/pages'

/** Leads to the same page in the other language. */
export function LangSwitch({ l }: { l: Lang }) {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const to: Lang = l === 'ro' ? 'en' : 'ro'
  const id = (Object.keys(pages) as PageId[]).find((k) => pages[k][l].path === path) ?? 'home'
  return <a className="lang" href={pages[id][to].path} hrefLang={to} lang={to}>{to === 'en' ? 'English' : 'Română'}</a>
}
