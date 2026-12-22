'use client'
import { usePathname } from 'next/navigation'
import React from 'react'

/** Leads to the same page in the other language. `pairs` holds the address of every page and of its counterpart. */
export function LangSwitch({ pairs, label, short, lang, home }: { pairs: Record<string, string>; label: string; short?: string; lang: string; home: string }) {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  return (
    <a aria-label={short && label} className="lang" href={pairs[path] ?? home} hrefLang={lang} lang={lang}>
      {short ?? label}
    </a>
  )
}
