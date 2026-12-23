import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; mark: Media; text?: string[]; items?: Fact[]; downloads?: string; actions: Action[] }

/** The quality certificate: TÜV SÜD's mark, what it says, the documents. */
export const Certificate: React.FC<Props> = ({ title, mark, text, items, downloads, actions }) => (
  <section className="band tone-pale">
    <div className="wrap certificate">
      <Picture media={mark} />
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {items && <FactList items={items} />}
        {downloads && <h3>{downloads}</h3>}
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
