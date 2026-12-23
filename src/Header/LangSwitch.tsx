'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import type { Lang } from '@/types'

/** Leads to the same page in the other language. */
export const LangSwitch: React.FC<{ lang: Lang; twins: Record<string, string> }> = ({ lang, twins }) => {
  const path = (usePathname() ?? '').replace(/(.)\/$/, '$1')
  const [other, label] = lang === 'ro' ? (['en', 'English'] as const) : (['ro', 'Română'] as const)
  return (
    // A full page load: the two languages have separate root layouts.
    <a className="lang" href={twins[path] ?? (lang === 'ro' ? '/en' : '/')} hrefLang={other} lang={other}>
      {label}
    </a>
  )
}
