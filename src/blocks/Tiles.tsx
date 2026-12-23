import React from 'react'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Tile = { title: string; href: string; text?: string; image: Media; focus?: string; whole?: boolean }

/** Heading on the left, three pictures a row on the right. The pictures are about 270 px wide at the source, so the tiles stay that small.
 *  `whole` shows a product picture uncropped. */
export const Tiles: React.FC<{ title: string; id?: string; text?: string[]; items: Tile[]; actions?: Action[]; tone?: 'pale' }> = ({ title, id, text, items, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap tiles-row">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <ul className="tiles">
        {items.map((i) => (
          <li className="tile" key={i.title}>
            <div className={i.whole ? 'shot shot-whole' : 'shot'}>
              <Picture focus={i.focus} media={i.image} />
            </div>
            <h3>
              <A href={i.href}>{i.title}</A>
            </h3>
            {i.text && (
              <p>
                <Md>{i.text}</Md>
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  </section>
)
