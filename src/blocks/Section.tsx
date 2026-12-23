import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action, Strings } from '@/types'

/** What every section of a content page may have around its own part. */
export type SectionProps = {
  t: Strings
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale'
  actions?: Action[]
  /** Something the firm still has to supply. */
  missing?: string
}

/** The title on the left and the rest beside it on wide screens. `wide`: the rest takes the whole width, under the title. */
export const Section: React.FC<SectionProps & { wide?: boolean; children?: React.ReactNode }> = (props) => {
  const { t, title, text, tone, id, actions, missing, wide, children } = props
  return (
    <section className={tone === 'pale' ? 'band pale' : 'band'} id={id}>
      <div className={title && !wide ? 'wrap beside' : 'wrap flow'}>
        {title && <h2>{title}</h2>}
        <div className="flow">
          {text && (
            <div className="measure stack">
              {text.map((p, i) => (
                <p key={i}>
                  <Md t={t}>{p}</Md>
                </p>
              ))}
            </div>
          )}
          {children}
          <Buttons actions={actions} t={t} />
          {missing && (
            <p className="placeholder">
              <strong>{t.missing}</strong> <Md t={t}>{missing}</Md>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
