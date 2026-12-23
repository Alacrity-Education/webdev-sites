import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; id?: string; text: string[]; list: string[]; actions?: Action[]; photo: Media }

/** One wide photo, with a heading and a list under it. */
export const PhotoText: React.FC<Props> = ({ title, id, text, list, actions, photo }) => (
  <section className="photo-text" id={id}>
    <Picture media={photo} sizes="(min-width: 48rem) 100vw, 160vw" />
    <div className="wrap photo-text-grid">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <ul className="bullets">
        {list.map((l) => (
          <li key={l}>
            <Md>{l}</Md>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
