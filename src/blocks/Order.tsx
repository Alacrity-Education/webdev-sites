import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action, Lang } from '@/types'

/** How to order or ask for an offer, with the phone numbers. Closes every page. */
export const Order: React.FC<{ title: string; text: string[]; actions: Action[]; items: Fact[]; lang: Lang }> = ({ title, text, actions, items, lang }) => (
  <section className="band order">
    <div className="wrap order-row">
      <div className="part">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <FactList items={items} lang={lang} />
    </div>
  </section>
)
