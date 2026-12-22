import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; facts?: Fact[]; text?: string[]; image: Media; caption?: string; actions?: Action[]; tone?: 'pale' }

/** A certificate, whole and uncropped, beside what is written on it. */
export const Certificate: React.FC<Props> = ({ title, facts, text, image, caption, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap certificate">
      <div className="stack-s">
        <h2>{joined(title)}</h2>
        {facts && <FactList items={facts} />}
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
