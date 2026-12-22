'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import type { Lang } from '@/types'

/** RO / EN: the other one leads to the same page in that language. */
export function LangSwitch({ lang, label, twins }: { lang: Lang; label: string; twins: Record<string, string> }) {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const other = lang === 'ro' ? 'en' : 'ro'
  const href = twins[path] ?? (other === 'en' ? '/en' : '/')
  return (
    <span aria-label={label} className="langs" role="group">
      {(['ro', 'en'] as const).map((l) =>
        l === lang ? (
          <span aria-current="true" key={l}>
            {l.toUpperCase()}
          </span>
        ) : (
          <a href={href} hrefLang={l} key={l} lang={l}>
            <span aria-hidden="true">{l.toUpperCase()}</span>
            <span className="sr">{l === 'en' ? 'English' : 'Română'}</span>
          </a>
        ),
      )}
    </span>
  )
}
