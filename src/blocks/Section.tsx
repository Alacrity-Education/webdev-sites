import React from 'react'
import { A, Md } from '@/components/Md'
import type { Action } from '@/types'

export type SectionProps = { id?: string; title?: string; text?: string; tone?: 'plain' | 'pale'; action?: Action }

/** One band of a page: heading with an optional link beside it, then the content. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ id, title, text, tone, action, children }) => (
  <section className={`band${tone === 'pale' ? ' pale' : ''}`} id={id}>
    <div className="wrap">
      {title && (
        <div className="band-head">
          <h2>{title}</h2>
          {action && <A href={action.href}>{action.label}</A>}
        </div>
      )}
      {text && (
        <p className="intro">
          <Md>{text}</Md>
        </p>
      )}
      {children}
    </div>
  </section>
)
