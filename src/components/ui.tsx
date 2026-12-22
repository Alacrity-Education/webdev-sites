import React from 'react'
import type { Lang } from '@/types'

/** Phone number as an address: "+40 720 53 44 88" gives "tel:+40720534488". */
export const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

/** Links to other sites carry an arrow and say so to screen readers. */
export const A: React.FC<{ href: string; lang: Lang; className?: string; children: React.ReactNode }> = ({
  href,
  lang,
  className,
  children,
}) => {
  const out = href.startsWith('http')
  return (
    <a className={className} href={href} rel={out ? 'noopener' : undefined}>
      {children}
      {out && (
        <>
          <span aria-hidden="true">&nbsp;↗</span>
          <span className="sr"> ({lang === 'ro' ? 'pe alt site' : 'on another site'})</span>
        </>
      )}
    </a>
  )
}

/** Plain text with [label](address) links. */
export const Text: React.FC<{ children: string; lang: Lang }> = ({ children, lang }) => (
  <>
    {children.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
      return m ? (
        <A href={m[2]!} key={i} lang={lang}>
          {m[1]}
        </A>
      ) : (
        part
      )
    })}
  </>
)

export const Section: React.FC<{ title?: string; id?: string; tint?: boolean; children: React.ReactNode }> = ({
  title,
  id,
  tint,
  children,
}) => (
  <section className={tint ? 'section tint' : 'section'} id={id}>
    <div className="wrap">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  </section>
)
