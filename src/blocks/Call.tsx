import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'

/** The closing band of a page: how to ask for an offer. */
export const Call: React.FC<{ title: string; text: string; actions: Action[] }> = ({ title, text, actions }) => (
  <section className="call-band">
    <div className="wrap">
      <div>
        <h2>{joined(title)}</h2>
        <p>
          <Md>{text}</Md>
        </p>
      </div>
      <Buttons actions={actions} />
    </div>
  </section>
)
