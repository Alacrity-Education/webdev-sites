import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Solar } from '@/components/Solar'
import type { Action } from '@/types'

/** The photovoltaic job of 2015: the drawing beside text or facts. */
export const GreenJob: React.FC<{ title: string; text?: string[]; facts?: Fact[]; actions?: Action[] }> = ({ title, text, facts, actions }) => (
  <section className="band">
    <div className="wrap green-job">
      <Solar />
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {facts && <FactList items={facts} />}
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
