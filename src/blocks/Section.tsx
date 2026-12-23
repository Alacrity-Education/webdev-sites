import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** What every section of a content page may have around its own part. */
export type SectionProps = {
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale' | 'dark'
  actions?: Action[]
  /** Something the firm still has to supply. */
  missing?: string
}

/** The title on top and everything else under it. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, text, tone, id, actions, missing, children }) => (
  <section className={tone ? `band ${tone}` : 'band'} id={id}>
    <div className="wrap flow">
      {title && <h2>{joined(title)}</h2>}
      {text && (
        <div className="prose-width stack">
          <Paragraphs text={text} />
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
