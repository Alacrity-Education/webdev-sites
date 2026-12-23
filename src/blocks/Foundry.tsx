import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** The pour, on the dark of the photo itself, with the figures of the foundry beside it. */
export const Foundry: React.FC<{ title: string; text: string[]; items: Fact[]; image: Media; focus?: string; actions?: Action[] }> = ({
  title,
  text,
  items,
  image,
  focus,
  actions,
}) => (
  <section className="foundry">
    <Picture focus={focus} media={image} sizes="(min-width: 56rem) 45vw, 100vw" />
    <div className="foundry-text">
      <h2>{joined(title)}</h2>
      <Paragraphs text={text} />
      <FactList items={items} />
      <Buttons actions={actions} quiet />
    </div>
  </section>
)
