import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

/** One window profile: text beside its section drawing. The numbers in the drawing are explained in the list.
 *  The same captions are printed small in the right half of the picture, so only its left half is shown. */
export const Profile: React.FC<{ id: string; title: string; code?: string; data?: string[]; text: string[]; legend?: string[]; list?: string[]; image: Media; half?: boolean; tone?: 'pale' }> = ({
  id,
  title,
  code,
  data,
  text,
  legend,
  list,
  image,
  half = true,
  tone,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap profile">
      <figure className={half ? 'half' : undefined}>
        <Picture media={image} />
        {code && <figcaption>{code}</figcaption>}
      </figure>
      <div className="prose">
        <h2>{joined(title)}</h2>
        {data && (
          <ul className="data">
            {data.map((d) => (
              <li key={d}>{joined(d)}</li>
            ))}
          </ul>
        )}
        <Paragraphs text={text} />
        {legend && (
          <ol className="legend">
            {legend.map((l) => (
              <li key={l}>{joined(l)}</li>
            ))}
          </ol>
        )}
        {list && (
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  </section>
)
