'use client'
import Link from 'next/link'
import React from 'react'

/** Internal links go through next/link; links to other sites carry an arrow. */
export const A: React.FC<
  { href: string; children: React.ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>
> = ({ href, children, ...rest }) => {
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
          <span className="sr-only"> (pe alt site)</span>
        </>
      )}
    </a>
  )
}
