import React from 'react'
import { Md } from '@/components/Md'
import type { Lang } from '@/types'

export type SectionProps = { lang: Lang; title?: string; text?: string; tone?: 'plain' | 'pale'; id?: string }

export const Section: React.FC<SectionProps & { children: React.ReactNode }> = ({ lang, title, text, tone, id, children }) => (
  <section className={`band${tone === 'pale' ? ' pale' : ''}`} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head">
          {title && <h2>{title}</h2>}
          {text && (
            <p>
              <Md lang={lang}>{text}</Md>
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  </section>
)

export const Source: React.FC<{ lang: Lang; children?: string }> = ({ lang, children }) =>
  children ? (
    <p className="source">
      <Md lang={lang}>{children}</Md>
    </p>
  ) : null
