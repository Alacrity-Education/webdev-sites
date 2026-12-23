import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'

/** Last band before the footer. */
export const ContactBand: React.FC<{ title: string; text: string; actions: Action[] }> = ({ title, text, actions }) => (
  <section className="contact-band">
    <div className="wrap">
      <div>
        <h2>{joined(title)}</h2>
        <p>{text}</p>
      </div>
      <Buttons actions={actions} />
    </div>
  </section>
)
