import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** What every section may have around its own part. */
export type SectionProps = {
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale'
  actions?: Action[]
  /** Something the laboratory still has to supply. */
  missing?: string
}

/** The title on the left and the rest beside it on wide screens. `wide`: the rest takes the whole width, under the title. */
export const Section: React.FC<SectionProps & { wide?: boolean; children?: React.ReactNode }> = ({ title, text, tone, id, actions, missing, wide, children }) => (
  <section className={tone === 'pale' ? 'band pale' : 'band'} id={id}>
    <div className={title && !wide ? 'wrap beside' : 'wrap flow'}>
      {title && (
        <h2>
          <Md>{title}</Md>
        </h2>
      )}
      <div className="flow">
        {text && (
          <div className="prose stack">
            <Paragraphs text={text} />
          </div>
        )}
        {children}
        {missing && <Missing>{missing}</Missing>}
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)

export const Missing: React.FC<{ children: string }> = ({ children }) => (
  <p className="placeholder">
    <strong>De completat:</strong> <Md>{children}</Md>
  </p>
)
