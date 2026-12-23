import React from 'react'
import { Buttons } from '@/components/Link'
import type { Action, Lang } from '@/types'

export type SectionProps = {
  lang: Lang
  title?: string
  text?: string[]
  tone?: 'plain' | 'pale'
  actions?: Action[]
}

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({
  lang,
  title,
  text,
  tone,
  actions,
  children,
}) => (
  <section className={tone === 'pale' ? 'band pale' : 'band'}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head">
          {title && <h2>{title}</h2>}
          {text?.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      )}
      {children}
      <Buttons actions={actions} lang={lang} />
    </div>
  </section>
)
