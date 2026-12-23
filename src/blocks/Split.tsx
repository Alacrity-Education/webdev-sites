import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { type Data, DataTable } from './Table'

type Props = { title: string; id?: string; text?: string[]; table?: Data; list?: string[]; image: Media; focus?: string; caption?: string; actions?: Action[]; tone?: 'pale' }

/** Text, with an optional table or list, beside one photo. Upright photos stay upright. */
export const Split: React.FC<Props> = ({ title, id, text, table, list, image, focus, caption, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${image.height > image.width ? ' split-tall' : ''}`}>
      <figure>
        <Picture focus={focus} media={image} sizes="(max-width: 896px) 100vw, 600px" />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {table && <DataTable {...table} />}
        {list && (
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        )}
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
