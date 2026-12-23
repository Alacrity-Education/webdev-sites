'use client'
import { usePathname } from 'next/navigation'
import React from 'react'

type Other = { lang: string; label: string; home: string }

/** Links to the same page in the other languages, or to their front page. `versions` is keyed by address, then by language. */
export function LangSwitch({ versions, others, label }: { versions: Record<string, Record<string, string>>; others: Other[]; label: string }) {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  return (
    <span aria-label={label} className="langs" role="group">
      {others.map((o) => (
        <a href={versions[path]?.[o.lang] ?? o.home} hrefLang={o.lang} key={o.lang} lang={o.lang}>
          {o.label}
        </a>
      ))}
    </span>
  )
}
