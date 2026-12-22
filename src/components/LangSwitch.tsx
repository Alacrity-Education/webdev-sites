'use client'
import { usePathname } from 'next/navigation'

import { PATHS } from '@content/routes'
import type { Lang } from '@content/site'

/** Leads to the same page in the other language. */
export function LangSwitch({ lang }: { lang: Lang }) {
  const at = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const pair = Object.values(PATHS).find((p) => (p as readonly string[]).includes(at)) ?? PATHS.home
  return lang === 'ro'
    ? <a className="lang" href={pair[1]} lang="en" hrefLang="en">English</a>
    : <a className="lang" href={pair[0]} lang="ro" hrefLang="ro">Română</a>
}
