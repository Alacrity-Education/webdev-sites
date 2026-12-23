import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'

/** How to order, at the end of every page: by phone or e-mail, there is no form. */
export const Offer: React.FC<{ title: string; text: string; actions: Action[] }> = ({ title, text, actions }) => (
  <section className="offer">
    <div className="wrap offer-row">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <p>
          <Md>{text}</Md>
        </p>
      </div>
      <Buttons actions={actions} />
    </div>
  </section>
)
