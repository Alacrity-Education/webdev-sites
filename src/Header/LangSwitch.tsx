'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import type { Lang } from '@/types'

/** Leads to the same page in the other language. `pairs`: address here → address there. */
export const LangSwitch: React.FC<{ to: Lang; label: string; pairs: Record<string, string> }> = ({ to, label, pairs }) => {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  return (
    <a aria-label={label} className="lang" href={pairs[path] ?? (to === 'en' ? '/en' : '/')} hrefLang={to} lang={to}>
      {to.toUpperCase()}
    </a>
  )
}
