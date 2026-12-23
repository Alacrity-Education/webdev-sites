import React from 'react'
import { Buttons, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

export type SectionProps = { id?: string; title?: string; text?: string[]; tone?: 'plain' | 'pale'; actions?: Action[] }

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, text, tone, id, actions, children }) => (
  <section className={`band${tone === 'pale' ? ' pale' : ''}`} id={id}>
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
          <Buttons actions={actions} outlined />
        </div>
      )}
    </div>
  </section>
)

/** Something the firm still has to supply. */
export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <Section>
    <p className="placeholder">
      <strong>De completat:</strong> {text}
    </p>
  </Section>
)
