'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const useEnglish = () => /^\/en(\/|$)/.test(usePathname() ?? '/')

/** Interface text in the language of the page. */
export const T: React.FC<{ ro: string; en: string }> = ({ ro, en }) => <>{useEnglish() ? en : ro}</>

/** Internal links go through next/link; links to other sites carry an arrow. */
export const A: React.FC<
  { href: string; children: React.ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>
> = ({ href, children, ...rest }) => {
  const english = useEnglish()
  if (href.startsWith('/') || href.startsWith('#'))
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    )
  const web = href.startsWith('http')
  return (
    <a href={href} rel={web ? 'noopener' : undefined} {...rest}>
      {children}
      {web && (
        <>
          <span aria-hidden="true">&nbsp;↗</span>
          <span className="sr-only">{english ? ' (on another site)' : ' (pe alt site)'}</span>
        </>
      )}
    </a>
  )
}

/** Leads to the same page in the other language; `pairs` maps every address. */
export const LanguageSwitch: React.FC<{ pairs: Record<string, string> }> = ({ pairs }) => {
  const english = useEnglish()
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const to = pairs[path] ?? (english ? '/' : '/en')
  return (
    <a className="lang" href={to} hrefLang={english ? 'ro' : 'en'} lang={english ? 'ro' : 'en'}>
      {english ? 'Română' : 'English'}
    </a>
  )
}
