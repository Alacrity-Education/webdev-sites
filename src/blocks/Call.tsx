import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; image?: Media; phone: Action; text: string[]; actions?: Action[] }

/** How to ask for a price: the phone number, large, beside an electrician at work. */
export const Call: React.FC<Props> = ({ title, image, phone, text, actions }) => (
  <section className="band tone-navy">
    <div className="wrap call-band">
      {image && <Picture media={image} />}
      <div className="stack-s">
        <h2>{joined(title)}</h2>
        <p className="big-phone">
          <A href={phone.href}>{phone.label}</A>
        </p>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
