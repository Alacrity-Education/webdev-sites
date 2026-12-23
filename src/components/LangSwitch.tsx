'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import type { Lang } from '@/types'

const NAMES: Record<Lang, string> = { ro: 'Română', en: 'English', it: 'Italiano' }

/** Leads to the same page in the other languages. */
export const LangSwitch: React.FC<{ lang: Lang; label: string; addresses: Record<Lang, string>[]; full?: boolean }> = ({ lang, label, addresses, full }) => {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const here = addresses.find((a) => a[lang] === path) ?? addresses[0]!
  return (
    <ul aria-label={label} className="langs">
      {(Object.keys(NAMES) as Lang[]).map((l) => (
        <li key={l}>
          <a aria-current={l === lang ? 'true' : undefined} aria-label={full ? undefined : NAMES[l]} href={here[l]} hrefLang={l} lang={l}>
            {full ? NAMES[l] : l.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  )
}
