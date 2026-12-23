import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'

export type SectionProps = {
  id?: string
  title?: string
  text?: string
  tone?: 'plain' | 'pale'
  actions?: Action[]
  /** What the firm still has to supply, marked as such. */
  missing?: string[]
  source?: string
}

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({
  title,
  text,
  tone,
  id,
  actions,
  missing,
  source,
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
        <ul className="missing">
          {missing.map((m) => (
            <li key={m}>
              <span className="todo">{m}</span>
            </li>
          ))}
        </ul>
      )}
      <Buttons actions={actions} />
      {source && (
        <p className="source">
          <Md>{source}</Md>
        </p>
      )}
    </div>
  </section>
)
