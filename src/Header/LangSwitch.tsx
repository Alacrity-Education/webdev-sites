'use client'
import { usePathname } from 'next/navigation'

/** Link to the same page in the other language. `pairs` maps every address to its twin. */
export function LangSwitch({ pairs, label, lang, fallback }: { pairs: Record<string, string>; label: string; lang: string; fallback: string }) {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  return (
    <a className="lang" href={pairs[path] ?? fallback} hrefLang={lang} lang={lang}>
      {label}
    </a>
  )
}
