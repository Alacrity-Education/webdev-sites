import React from 'react'
import { Buttons } from '@/components/Link'
import type { Action, Lang } from '@/types'

export type SectionProps = {
  lang: Lang
  id?: string
  title: string
  text?: string[]
  actions?: Action[]
}

export const Section: React.FC<SectionProps & { className?: string; children?: React.ReactNode }> = ({
  lang,
  id,
  title,
  text,
  actions,
  className = '',
  children,
}) => (
  <section className={`band ${className}`} id={id}>
    <div className="wrap">
      <div className="section-head">
        <h2>{title}</h2>
        {text?.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      {children}
      <Buttons actions={actions} lang={lang} />
    </div>
  </section>
)
