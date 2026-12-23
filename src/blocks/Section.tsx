import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { type Lang, T } from '@/i18n'
import type { Action, Media } from '@/types'

/** What every section of a page may have around its own part. */
export type SectionProps = {
  lang: Lang
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale' | 'dark'
  actions?: Action[]
  /** Something the firm still has to supply. */
  missing?: string
  /** The membership badge the firm shows in its own header; it leads to the Chamber. */
  badge?: Media
}

/** The title on the left and the rest beside it on wide screens. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = (props) => {
  const { lang, title, text, tone, id, actions, missing, badge, children } = props
  return (
    <section className={tone ? `band ${tone}` : 'band'} id={id}>
      <div className={title ? 'wrap beside' : 'wrap'}>
        {title && <h2>{joined(title)}</h2>}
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
          {badge && (
            <a className="badge" href="https://cafr.ro/">
              <img alt={T[lang].member} height={badge.height} loading="lazy" src={badge.url} width={badge.width} />
              <span className="sr"> ({T[lang].menu.external})</span>
            </a>
          )}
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
