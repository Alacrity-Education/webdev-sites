import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** How to reach the farm, on the yellow of the company's old headings. */
export const Call: React.FC<{ title: string; text: string[]; actions: Action[] }> = ({ title, text, actions }) => (
  <section className="call-band">
    <div className="wrap">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <Buttons actions={actions} />
    </div>
  </section>
)
