import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Lang, Media } from '@/types'

/** Photos of finished and unfinished works, with the company's own captions. Upright photos take one column, the others two. */
export const Uses: React.FC<{ lang: Lang; title?: string; text?: string; items: { image: Media; caption: string }[]; actions?: Action[] }> = ({ lang, title, text, items, actions }) => (
  <section className="band wrap">
    {title && <h2>{joined(title)}</h2>}
    {text && (
      <p className="prose">
        <Md lang={lang}>{text}</Md>
      </p>
    )}
    <ul className={items.length > 3 ? 'uses uses-all' : 'uses'}>
      {items.map(({ image, caption }, i) => (
        <li className={image.height > image.width ? 'tall' : 'flat'} key={i}>
          <figure>
            <Picture lang={lang} media={image} />
            <figcaption>{caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} lang={lang} />
  </section>
)
