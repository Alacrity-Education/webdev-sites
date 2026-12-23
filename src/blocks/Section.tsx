import React from 'react'
import type { Action } from '@/types'
import { Buttons, Paragraphs } from '@/components/Md'

export type SectionProps = { id?: string; title?: string; text?: string[]; tone?: 'pale'; actions?: Action[] }

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, text, tone, id, actions, children }) => (
  <section className={`band${tone ? ` ${tone}` : ''}`} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head stack">
          {title && <h2>{title}</h2>}
          <Paragraphs text={text} />
        </div>
      )}
      {children}
      {actions && (
        <div className="after">
          <Buttons actions={actions} />
        </div>
      )}
    </div>
  </section>
)
