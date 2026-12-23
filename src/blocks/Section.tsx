import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'

/** What every section of a content page may have around its own part. */
export type SectionProps = {
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale' | 'solid'
  actions?: Action[]
  /** Something the firm still has to supply. */
  missing?: string
}

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, text, tone, id, actions, missing, children }) => (
  <section className={tone ? `band ${tone}` : 'band'} id={id}>
    <div className="wrap flow">
      {title && (
        <h2>
          <Md>{title}</Md>
        </h2>
      )}
      {text && (
        <div className="prose stack">
          {text.map((p, i) => (
            <p key={i}>
              <Md>{p}</Md>
            </p>
          ))}
        </div>
      )}
      {children}
      <Buttons actions={actions} />
      {missing && (
        <p className="placeholder">
          <strong>De completat:</strong> <Md>{missing}</Md>
        </p>
      )}
    </div>
  </section>
)
