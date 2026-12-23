import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** A blue area that ends in slanted bars, like the logo. */
export const Jet: React.FC<{ title: string; text: string[]; actions?: Action[] }> = ({ title, text, actions }) => (
  <section className="wrap jet-wrap">
    <div className="jet slats">
      <h2>{joined(title)}</h2>
      <div>
        <Paragraphs text={text} />
        <Buttons actions={actions} quiet />
      </div>
    </div>
  </section>
)
