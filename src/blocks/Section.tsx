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
  /** On wide screens the section's own part stands to the right of the text. */
  split?: boolean
  actions?: Action[]
  /** Something the firm still has to supply. */
  missing?: string
}

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ lang, title, text, tone, id, split, actions, missing, children }) => {
  const own = children && <div className="own">{children}</div>
  return (
    <section className={tone === 'pale' ? 'band pale' : 'band'} id={id}>
      <div className={split ? 'wrap split' : 'wrap flow'}>
        <div className="flow">
          {title && <h2>{title}</h2>}
          {text && (
            <div className="prose stack">
              {text.map((p, i) => (
                <p key={i}>
                  <Md lang={lang}>{p}</Md>
                </p>
              ))}
            </div>
          )}
          {!split && own}
          <Buttons actions={actions} lang={lang} />
          {missing && (
            <p className="placeholder">
              <strong>{T[lang].missing}</strong> <Md lang={lang}>{missing}</Md>
            </p>
          )}
        </div>
        {split && own}
      </div>
    </section>
  )
}
