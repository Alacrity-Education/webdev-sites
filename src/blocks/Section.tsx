import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** What every section of a content page may have around its own part. */
export type SectionProps = {
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale' | 'navy'
  /** The sentence that answers or closes the section. */
  after?: string
  actions?: Action[]
  /** Something the firm still has to supply. */
  missing?: string
  source?: string
}

/** The title on the left and the rest beside it on wide screens. `wide`: the rest takes the whole width, under the title. */
export const Section: React.FC<SectionProps & { wide?: boolean; children?: React.ReactNode }> = (props) => {
  const { title, text, tone, id, after, actions, missing, source, wide, children } = props
  return (
    <section className={tone ? `band ${tone}` : 'band'} id={id}>
      <div className={wide ? 'wrap flow' : 'wrap beside'}>
        {title && <h2>{joined(title)}</h2>}
        <div className="flow">
          {text && (
            <div className="prose-width stack">
              <Paragraphs text={text} />
            </div>
          )}
          {children}
          {after && (
            <p className="after">
              <Md>{after}</Md>
            </p>
          )}
          <Buttons actions={actions} />
          {missing && (
            <p className="placeholder">
              <strong>De completat:</strong> <Md>{missing}</Md>
            </p>
          )}
          {source && (
            <p className="source">
              <Md>{source}</Md>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
