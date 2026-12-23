'use client'
import { usePathname } from 'next/navigation'
import React from 'react'

/** Leads to the same page in the other language. `pairs`: address here → address there. */
export function LangSwitch({ pairs, fallback, label, lang }: { pairs: Record<string, string>; fallback: string; label: string; lang: string }) {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  return (
    <a className="lang" href={pairs[path] ?? fallback} hrefLang={lang} lang={lang}>
      {label}
    </a>
  )
}
