import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action, WithLang } from '@/types'

export type SectionProps = WithLang & { title?: string; id?: string; intro?: string[]; tone?: 'pale'; actions?: Action[] }

/** Every section of a page: heading, intro and buttons on the left, content on the right. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ lang, title, id, intro, tone, actions, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="section-head">
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs lang={lang} text={intro} />
        <Buttons actions={actions} lang={lang} />
      </div>
      <div className="section-body">{children}</div>
    </div>
  </section>
)
