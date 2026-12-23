import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Mark } from '@/components/Logo'
import type { Action } from '@/types'

/** The company's safety message, with the flame and drop of its logo. */
export const Safety: React.FC<{ title: string; text: string[]; actions?: Action[] }> = ({ title, text, actions }) => (
  <section className="dark safety">
    <div className="wrap">
      <div>
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <Mark />
    </div>
  </section>
)
