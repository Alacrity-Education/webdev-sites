import React from 'react'
import { Md } from '@/components/Md'

export type SectionProps = {
  id?: string
  title?: string
  text?: string
  tone?: 'plain' | 'pale' | 'field'
  /** Something the firm still has to supply: shown as a marked placeholder. */
  missing?: string
}

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({
  title,
  text,
  tone,
  id,
  missing,
  children,
}) => (
  <section className={`band ${tone ?? 'plain'}`} id={id}>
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
        <p className="missing">
          <span className="todo">{missing}</span>
        </p>
      )}
    </div>
  </section>
)
