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
}

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ lang, id, title, text, tone, actions, missing, children }) => (
  <section className={tone === 'pale' ? 'band pale' : 'band'} id={id}>
    <div className="wrap flow">
      {title && <h2>{title}</h2>}
      {text?.length ? (
        <div className="prose stack">
          {text.map((p) => (
            <p key={p}>
              <Md lang={lang}>{p}</Md>
            </p>
          ))}
        </div>
      ) : null}
      {children}
      {missing && (
        <p className="placeholder">
          <strong>{T[lang].missing}</strong> <Md lang={lang}>{missing}</Md>
        </p>
      )}
      <Buttons actions={actions} lang={lang} />
    </div>
  </section>
)
