import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { type Lang, T } from '@/i18n'
import type { Action } from '@/types'

/** What every section of a page may have around its own part. */
export type SectionProps = {
  lang: Lang
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale'
  actions?: Action[]
  /** Something the firm still has to supply. */
  missing?: string
  source?: string
}

/** The title on the left and the rest beside it on wide screens. `wide`: the rest takes the whole width, under the title. */
export const Section: React.FC<SectionProps & { wide?: boolean; children?: React.ReactNode }> = (props) => {
  const { lang, title, text, tone, id, actions, missing, source, wide, children } = props
  return (
    <section className={tone === 'pale' ? 'band pale' : 'band'} id={id}>
      <div className={title && !wide ? 'wrap beside' : 'wrap flow'}>
        {title && <h2>{title}</h2>}
        <div className="flow">
          {text && (
            <div className="prose-width stack">
              {text.map((p) => (
                <p key={p}>
                  <Md lang={lang}>{p}</Md>
                </p>
              ))}
            </div>
          )}
          {children}
          <Buttons actions={actions} lang={lang} />
          {missing && (
            <p className="placeholder">
              <strong>{T[lang].missing}</strong> <Md lang={lang}>{missing}</Md>
            </p>
          )}
          {source && (
            <p className="source">
              <Md lang={lang}>{source}</Md>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
