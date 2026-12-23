import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = {
  title: string
  id?: string
  text?: string[]
  list?: string[]
  facts?: Fact[]
  images: Media[]
  caption?: string
  actions?: Action[]
  tone?: 'pale'
}

/** Text beside one or two pictures, each at most at its natural width. */
export const Split: React.FC<Props> = ({ title, id, text, list, facts, images, caption, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {list && (
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        )}
        {facts && <FactList items={facts} />}
        <Buttons actions={actions} />
      </div>
      <figure>
        <div className={images.length > 1 ? 'pair' : undefined}>
          {images.map((m) => (
            <Picture key={m.id} media={m} />
          ))}
        </div>
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
