import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** The blue band that closes a page: what to do next, by phone or e-mail. */
export const Band: React.FC<{ title: string; text?: string[]; actions: Action[] }> = ({ title, text, actions }) => (
  <section className="cta-band">
    <div className="wrap">
      <div>
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <Buttons actions={actions} />
    </div>
  </section>
)
