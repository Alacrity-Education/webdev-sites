import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { Photo } from '@/components/Photo'
import { type Lang, T } from '@/i18n'
import type { Action, Media } from '@/types'

/** What every section of a page may have around its own part. */
export type SectionProps = {
  lang: Lang
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale' | 'blue'
  /** Shown under the title. */
  photo?: Media
  actions?: Action[]
  /** Something the firm still has to supply. */
  missing?: string
}

/** The title on the left and the rest beside it on wide screens. `wide`: the rest takes the whole width, under the title. */
export const Section: React.FC<SectionProps & { wide?: boolean; children?: React.ReactNode }> = (props) => {
  const { lang, title, text, tone, id, photo, actions, missing, wide, children } = props
  return (
    <section className={tone ? `band ${tone}` : 'band'} id={id}>
      <div className={title && !wide ? 'wrap beside' : 'wrap flow'}>
        {title && (
          <div>
            <h2>
              <Md lang={lang}>{title}</Md>
            </h2>
            {photo && <Photo lang={lang} photo={photo} />}
          </div>
        )}
        <div className="flow">
          {text && (
            <div className="prose-width stack">
              {text.map((p, i) => (
                <p key={i}>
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
        </div>
      </div>
    </section>
  )
}
