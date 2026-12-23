import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { type Lang, T } from '@/i18n'
import type { Action } from '@/types'

/** What every section of a content page may have around its own part. */
export type SectionProps = {
  lang: Lang
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale'
  /** The sentence that closes the section. */
  after?: string
  actions?: Action[]
  /** Something the firm still has to supply. */
  missing?: string
}

/** The title on the left and the rest beside it on wide screens. `wide`: the rest takes the whole width, under the title. */
export const Section: React.FC<SectionProps & { wide?: boolean; children?: React.ReactNode }> = (props) => {
  const { lang, title, text, tone, id, after, actions, missing, wide, children } = props
  return (
    <section className={tone ? `band ${tone}` : 'band'} id={id}>
      <div className={wide ? 'wrap flow' : 'wrap beside'}>
        {title && (
          <h2>
            <Md>{title}</Md>
          </h2>
        )}
        <div className="flow">
          {text && (
            <div className="prose-width stack">
              <Paragraphs text={text} />
            </div>
          )}
          {children}
          {after && (
            <p className="prose-width">
              <Md>{after}</Md>
            </p>
          )}
          <Buttons actions={actions} />
          {missing && (
            <p className="placeholder">
              <strong>{T[lang].missing}</strong> <Md>{missing}</Md>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
