'use client'
import { usePathname } from 'next/navigation'
import { T } from '@/site/strings'

/** The hidden note after a link that leaves the site, in the page's language. */
export const OnOtherSite = () => {
  const lang = /^\/en(\/|$)/.test(usePathname() ?? '/') ? 'en' : 'ro'
  return <span className="sr"> ({T[lang].menu.external})</span>
}
