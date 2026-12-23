'use client'
import { usePathname } from 'next/navigation'

/** The same page in the other language, or the closest one. `map`: address → address. */
export function LangLink({ to, label, map }: { to: 'ro' | 'en'; label: string; map: Record<string, string> }) {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  return (
    <a className="lang" href={map[path] ?? (to === 'en' ? '/en' : '/')} hrefLang={to} lang={to}>
      {label}
    </a>
  )
}
