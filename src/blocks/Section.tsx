import React from 'react'
import { Md } from '@/components/Md'

export type SectionProps = {
  id?: string
  title?: string
  text?: string
  tone?: 'plain' | 'pale'
  /** Where the facts come from, and their date. */
  source?: string
  /** Something the firm still has to supply. */
  missing?: string
}

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({
  title,
  text,
  tone,
  id,
  source,
  missing,
  children,
}) => (
  <section className={`band${tone === 'pale' ? ' pale' : ''}`} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head">
          {title && <h2>{title}</h2>}
          {text && (
            <p>
              <Md>{text}</Md>
            </p>
          )}
        </div>
      )}
      {children}
      {missing && (
        <p className="source">
          <span className="todo">{missing}</span>
        </p>
      )}
      {source && (
        <p className="source">
          <Md>{source}</Md>
        </p>
      )}
    </div>
  </section>
)
