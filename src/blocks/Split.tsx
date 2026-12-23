import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; id?: string; text?: string[]; facts?: Fact[]; image: Media; scan?: boolean; actions?: Action[]; tone?: 'pale' }

/** Text or facts beside one picture. `scan` is for a page of a document: narrow, uncropped, with a border. */
export const Split: React.FC<Props> = ({ title, id, text, facts, image, scan, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${scan ? ' split-scan' : ''}`}>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {facts && <FactList items={facts} />}
        <Buttons actions={actions} />
      </div>
      <Picture className={scan ? 'scan' : 'photo'} media={image} />
    </div>
  </section>
)
