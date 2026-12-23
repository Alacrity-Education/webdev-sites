import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action, Lang } from '@/types'

export type SectionProps = { title: string; id?: string; intro?: string[]; tone?: 'pale'; actions?: Action[]; lang: Lang }

/** Every section: heading and short intro on the left, content on the right. */
export const Section: React.FC<SectionProps & { children: React.ReactNode }> = ({ title, id, intro, tone, actions, lang, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap band-row">
      <div className="band-head">
        <h2>{joined(title)}</h2>
        <Paragraphs lang={lang} text={intro} />
        <Buttons actions={actions} lang={lang} quiet />
      </div>
      <div className="band-body">{children}</div>
    </div>
  </section>
)
