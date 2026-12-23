'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import type { Lang } from '@/types'

/** Romanian page → its English counterpart. Pages that exist only in Romanian lead to the English home page. */
const PAIRS: [string, string][] = [
  ['/', '/en'],
  ['/distributie', '/en/distribution'],
  ['/cerere-de-oferta', '/en/offer-request'],
  ['/info-stoc', '/en/stock-info'],
  ['/contact', '/en/contact'],
]

export const LangSwitch: React.FC<{ lang: Lang }> = ({ lang }) => {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  if (lang === 'en')
    return (
      <a className="lang" href={PAIRS.find(([, en]) => en === path)?.[0] ?? '/'} hrefLang="ro" lang="ro">
        Română
      </a>
    )
  const pair = PAIRS.find(([ro]) => ro === path) ?? (path.startsWith('/distributie/') ? PAIRS[1] : PAIRS[0])
  return (
    <a className="lang" href={pair![1]} hrefLang="en" lang="en">
      English
    </a>
  )
}
