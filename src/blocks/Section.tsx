import React from 'react'
import { joined, Md } from '@/components/Md'

export type SectionProps = { title?: string; text?: string; id?: string; tone?: 'pale' | null }

/** One band of the page: optional heading, optional line of text, content. */
export const Section: React.FC<SectionProps & { children: React.ReactNode }> = ({ title, text, id, tone, children }) => (
  <section className={tone ? `band tone-${tone}` : 'band'} id={id}>
    <div className="wrap">
      {title && (
        <div className="band-head">
          <h2>{joined(title)}</h2>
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
