'use client'
import { usePathname } from 'next/navigation'
import React from 'react'

/** Leads to the same page in the other language. `pairs` holds the address of every page and of its counterpart. */
export function LangSwitch({ pairs, label, lang, home }: { pairs: Record<string, string>; label: string; lang: string; home: string }) {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  return (
    <a className="lang" href={pairs[path] ?? home} hrefLang={lang} lang={lang}>
      {label}
    </a>
  )
}
