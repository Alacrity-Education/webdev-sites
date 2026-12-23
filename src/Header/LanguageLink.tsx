'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import type { Locale } from '@/types'

/** Opens the same page in the other language. */
export function LanguageLink({ locale, pairs }: { locale: Locale; pairs: Record<string, string> }) {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  const to = locale === 'ro' ? 'hu' : 'ro'
  return (
    <a className="lang" href={pairs[path] ?? (to === 'ro' ? '/' : '/hu')} hrefLang={to} lang={to}>
      {to === 'ro' ? 'Română' : 'Magyar'}
    </a>
  )
}
