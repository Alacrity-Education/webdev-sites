import React from 'react'
import { Md, Paragraphs } from '@/components/Md'
import { type Lang, UI } from '@/i18n'

export type SectionProps = {
  lang: Lang
  id?: string
  title?: string
  text?: string[]
  tone?: 'plain' | 'pale' | 'brand'
  /** Where the facts come from and when they were read. */
  source?: string
}

/** The title stands left, the content right; `wide` puts the content under the title. */
export const Section: React.FC<SectionProps & { wide?: boolean; children?: React.ReactNode }> = ({ title, text, tone = 'plain', id, source, lang, wide, children }) => (
  <section className={`band ${tone}`} id={id}>
    <div className={title && !wide ? 'wrap side' : 'wrap'}>
      {title && <h2>{title}</h2>}
      <div className="stack">
        <Paragraphs lang={lang} text={text} />
        {children}
        {source && (
          <p className="source">
            <Md lang={lang}>{source}</Md>
          </p>
        )}
      </div>
    </div>
  </section>
)

/** Something the company still has to supply. */
export const Missing: React.FC<{ lang: Lang; children: string }> = ({ lang, children }) => (
  <p className="placeholder">
    <strong>{UI[lang].missing}</strong> <Md lang={lang}>{children}</Md>
  </p>
)
