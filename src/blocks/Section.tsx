import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action, Lang } from '@/types'

export type SectionProps = { lang: Lang; title?: string; id?: string; intro?: string[]; tone?: 'pale'; actions?: Action[]; note?: string }

/** Every section of a page: heading, optional intro, content, optional note and buttons, on white or on the pale tint. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ lang, title, id, intro, tone, actions, note, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap stack">
      {(title || intro) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs lang={lang} text={intro} />
        </div>
      )}
      {children}
      {note && <p className="note">{joined(note)}</p>}
      <Buttons actions={actions} lang={lang} />
    </div>
  </section>
)
