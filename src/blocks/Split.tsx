import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = {
  title: string
  id?: string
  tone?: 'pale'
  text: string[]
  list?: string[]
  after?: string[]
  actions?: Action[]
  photo: Media
  /** Photo on the left on wide screens. */
  flip?: boolean
}

/** Text beside one photo. */
export const Split: React.FC<Props> = ({ title, id, tone, text, list, after, actions, photo, flip }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={flip ? 'wrap split split-flip' : 'wrap split'}>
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
        <Paragraphs text={after} />
        <Buttons actions={actions} />
      </div>
      {/* The wide photo is cropped to 3:2, so it is drawn about 1.7 times wider than its box. */}
      <Picture media={photo} sizes="(min-width: 56rem) 69rem, 172vw" />
    </div>
  </section>
)
