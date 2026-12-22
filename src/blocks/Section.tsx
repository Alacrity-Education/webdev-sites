import React from 'react'
import { Md } from '@/components/Md'

export type SectionProps = { id?: string; title?: string; text?: string; tone?: 'plain' | 'pale' }

export const Section: React.FC<SectionProps & { lang?: string; children?: React.ReactNode }> = ({ id, title, text, tone, lang, children }) => (
  <section className={`band${tone === 'pale' ? ' pale' : ''}`} id={id} lang={lang}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head">
          {title && <h2>{title}</h2>}
          {text && (
            <p>
              <Md>{text}</Md>
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  </section>
)
