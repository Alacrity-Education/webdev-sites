import React from 'react'
import { Moustache } from '@/components/Logo'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** The shop's story in short, beside the moustache of its logo. */
export const Story: React.FC<{ title: string; text: string[]; actions?: Action[] }> = ({ title, text, actions }) => (
  <section className="band">
    <div className="wrap story">
      <Moustache className="moustache" />
      <div>
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
