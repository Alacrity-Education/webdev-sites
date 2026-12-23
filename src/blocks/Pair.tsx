import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Bullets } from './Bullets'

type Props = { title: string; text: string[]; actions?: Action[]; listTitle: string; list: string[] }

/** Text on the left, a titled list on the right. */
export const Pair: React.FC<Props> = ({ title, text, actions, listTitle, list }) => (
  <section className="band">
    <div className="wrap pair">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <div>
        <h3>{joined(listTitle)}</h3>
        <Bullets list={list} />
      </div>
    </div>
  </section>
)
