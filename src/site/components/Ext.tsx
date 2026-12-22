import React from 'react'
import type { Lang } from '../i18n'

/** A link that leaves this site: an arrow for the eye, words for screen readers. */
export function Ext({
  href,
  lang,
  className,
  children,
}: {
  href: string
  lang: Lang
  className?: string
  children: React.ReactNode
}) {
  return (
    <a className={className} href={href} rel="external noreferrer">
      {children}
      {'\u2060' /* keeps the arrow on the last word's line */}
      <svg aria-hidden="true" className="ext" viewBox="0 0 12 12">
        <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span className="sr">{lang === 'ro' ? ' (site extern)' : ' (külső oldal)'}</span>
    </a>
  )
}
