import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** How to ask for an offer: a short text and buttons, with the contact data beside it. */
export const Offer: React.FC<{ title: string; text: string[]; actions?: Action[]; items: Fact[] }> = ({ title, text, actions, items }) => (
  <section className="band tone-yellow">
    <div className="wrap offer">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <FactList items={items} />
    </div>
  </section>
)
