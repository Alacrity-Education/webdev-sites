import React from 'react'
import { Buttons, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** What every section of a content page may have around its own part. */
export type SectionProps = {
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale'
  actions?: Action[]
}

/** The title on the left and the rest beside it on wide screens. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = (props) => {
  const { title, text, tone, id, actions, children } = props
  return (
    <section className={tone ? `band ${tone}` : 'band'} id={id}>
      <div className="wrap beside">
        {title && <h2>{title}</h2>}
        <div className="flow">
          {text && (
            <div className="prose-width stack">
              <Paragraphs text={text} />
            </div>
          )}
          {children}
          <Buttons actions={actions} />
        </div>
      </div>
    </section>
  )
}
