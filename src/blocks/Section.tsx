import React from 'react'
import { Md, Paragraphs } from '@/components/Md'
import { type Lang, UI } from '@/i18n'

export type SectionProps = { lang: Lang; id?: string; title?: string; text?: string[]; tone?: 'plain' | 'pale'; /** Where the facts come from and when they were read. */ source?: string }

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, text, tone, id, source, lang, children }) => (
  <section className={`band${tone === 'pale' ? ' pale' : ''}`} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head stack">
          {title && <h2>{title}</h2>}
          <Paragraphs lang={lang} text={text} />
        </div>
      )}
      {children}
      {source && (
        <p className="source">
          <Md lang={lang}>{source}</Md>
        </p>
      )}
    </div>
  </section>
)

/** Something the laboratory still has to supply. */
export const Missing: React.FC<{ lang: Lang; children: string }> = ({ lang, children }) => (
  <p className="placeholder">
    <strong>{UI[lang].missing}</strong> <Md lang={lang}>{children}</Md>
  </p>
)
