import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** How to ask for an offer; closes every page before the footer. */
export const Call: React.FC<{ title: string; text: string[]; actions: Action[] }> = ({ title, text, actions }) => (
  <section className="band tone-pale">
    <div className="wrap call-band">
      <div className="section-head">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <Buttons actions={actions} />
    </div>
  </section>
)
