import NextLink from 'next/link'
import React from 'react'
import { UI } from '@/i18n'
import type { Action, Lang } from '@/types'
import { glue } from '@/utilities/glue'

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{
  href: string
  lang: Lang
  className?: string
  children: React.ReactNode
}> = ({ href, lang, className, children: content }) => {
  const children = typeof content === 'string' ? glue(content) : content
  return href.startsWith('/') ? (
    <NextLink className={className} href={href}>
      {children}
    </NextLink>
  ) : (
    <a className={className} href={href}>
      {children}
      {/^https?:/.test(href) && (
        <>
          <span aria-hidden="true" className="ext">
            {'⁠ ↗'}
          </span>
          <span className="sr">{UI[lang].external}</span>
        </>
      )}
    </a>
  )
}

export const Buttons: React.FC<{ actions?: Action[]; lang: Lang }> = ({ actions, lang }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i ? 'btn btn-line' : 'btn'} href={a.href} key={a.href} lang={lang}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null
