'use client'

import { usePathname } from 'next/navigation'

import type { Lang } from '@/lib/i18n'

/** Leads to the same page in the other language, or to its home page. */
export const LangSwitch = ({ to, label, title, pairs }: { to: Lang; label: string; title: string; pairs: Record<Lang, string>[] }) => {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  const pair = pairs.find((p) => p[to === 'ro' ? 'hu' : 'ro'] === path)
  return (
    <a className="lang" href={pair?.[to] ?? (to === 'ro' ? '/' : '/hu')} hrefLang={to} lang={to} title={title}>
      {label}
    </a>
  )
}
