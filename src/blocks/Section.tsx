import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

export type Head = { title?: string; text?: string[]; pale?: boolean; id?: string }

/** A band of the page with an optional heading. */
export const Section: React.FC<Head & { children?: React.ReactNode }> = ({ title, text, pale, id, children }) => (
  <section className={pale ? 'band pale' : 'band'} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={text} />
        </div>
      )}
      {children}
    </div>
  </section>
)
