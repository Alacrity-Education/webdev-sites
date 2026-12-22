import React from 'react'
import type { Action, Media } from '@/types'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'

/** Text beside one photo. `quote` is set apart, with the person who said it. */
export const Split: React.FC<{
  title: string
  id?: string
  quote?: { text: string; by: string }
  text: string[]
  facts?: Fact[]
  image: Media
  focus?: string
  /** A drawing is shown whole, not cropped. */
  drawing?: boolean
  flip?: boolean
  actions?: Action[]
  tone?: 'pale'
}> = ({ title, id, quote, text, facts, image, focus, drawing, flip, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${flip ? ' split-flip' : ''}`}>
      <div className="prose">
        <h2>{joined(title)}</h2>
        {quote && (
          <blockquote>
            <p>{joined(quote.text)}</p>
            <footer>{quote.by}</footer>
          </blockquote>
        )}
        <Paragraphs text={text} />
        {facts && <FactList items={facts} />}
        <Buttons actions={actions} />
      </div>
      <Picture className={drawing ? 'split-drawing' : 'split-image'} focus={focus} media={image} />
    </div>
  </section>
)
