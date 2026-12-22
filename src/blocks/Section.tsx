import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

export type SectionProps = {
  id?: string
  title?: string
  text?: string[]
  tone?: 'plain' | 'pale'
  actions?: Action[]
  /** Where the facts come from and when they were read. */
  source?: string
}

export const Section: React.FC<SectionProps & { children?: React.ReactNode; className?: string }> = ({
  title, text, tone, id, actions, source, children, className = '',
}) => (
  <section className={`band ${tone === 'pale' ? 'pale ' : ''}${className}`.trim()} id={id}>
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
      {source && (
        <p className="source">
          <Md>{source}</Md>
        </p>
      )}
    </div>
  </section>
)

/** Something the firm still has to supply. */
export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <Section>
    <p className="placeholder">
      <strong>De completat:</strong> <Md>{text}</Md>
    </p>
  </Section>
)
