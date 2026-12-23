/* eslint-disable @next/next/no-img-element */
import React from 'react'
import type { Action } from '@/types'
import { Buttons, joined, Paragraphs } from '@/components/Md'

/** The second trade of the firm, on a flat dark band with the drawing of loose boards. */
export const Waste: React.FC<{ title: string; text: string[]; actions?: Action[]; id?: string }> = ({ title, text, actions, id }) => (
  <section className="band waste" id={id}>
    <div className="wrap">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <img alt="" height={573} loading="lazy" src="/desene/deseuri.svg" width={1156} />
    </div>
  </section>
)
