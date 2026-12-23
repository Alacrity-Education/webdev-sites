import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** A heading, text, and buttons. */
export const Prose: React.FC<{ title: string; text: string[]; actions?: Action[] }> = ({ title, text, actions }) => (
  <section className="band wrap stack">
    <div className="prose">
      <h2>{joined(title)}</h2>
      <Paragraphs text={text} />
    </div>
    <Buttons actions={actions} />
  </section>
)
