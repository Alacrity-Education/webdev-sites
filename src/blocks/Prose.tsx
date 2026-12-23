import React from 'react'
import type { Action, Media } from '@/types'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { SectionProps } from './Section'

type Props = SectionProps & {
  text?: string[]
  listTitle?: string
  list?: string[]
  after?: string[]
  actions?: Action[]
  /** A photo or a drawing beside the text; a drawing has a caption. */
  photo?: Media
  figure?: { image: Media; caption: string }
}

/** Heading, text, an optional list and closing text; with a picture beside them if there is one. */
export const Prose: React.FC<Props> = ({ title, id, tone, text, listTitle, list, after, actions, photo, figure }) => {
  const picture = photo ?? figure?.image
  return (
    <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
      <div className={`wrap${picture ? (figure ? ' beside beside-figure' : ' beside') : ''}`}>
        <div className="prose">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={text} />
          {listTitle && <h3>{listTitle}</h3>}
          {list && (
            <ul className={!picture && list.length > 3 ? 'bullets bullets-2' : 'bullets'}>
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
        {picture && (
          <figure className={figure ? 'drawing' : undefined}>
            <Picture media={picture} />
            {figure && <figcaption>{joined(figure.caption)}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
}
