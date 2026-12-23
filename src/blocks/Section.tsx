import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** What every section of a content page may have around its own part. */
export type SectionProps = {
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale'
  actions?: Action[]
  /** Something the practice still has to supply. */
  missing?: string
}

/** The title on the left and the rest beside it on wide screens. `wide`: the rest takes the whole width, under the title. */
export const Section: React.FC<SectionProps & { wide?: boolean; children?: React.ReactNode }> = (props) => {
  const { title, text, tone, id, actions, missing, wide, children } = props
  return (
    <section className={tone === 'pale' ? 'band pale' : 'band'} id={id}>
      <div className={title && !wide ? 'wrap beside' : 'wrap flow'}>
        {title && <h2>{title}</h2>}
        <div className="flow">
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
      </div>
    </section>
  )
}
