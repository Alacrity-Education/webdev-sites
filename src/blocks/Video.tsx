import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import type { Media } from '@/types'

/** One of the company's films, played from its own website. Nothing is downloaded before the visitor starts it. */
export const Video: React.FC<{ title: string; id?: string; tone?: 'pale'; text: string[]; list?: string[]; src: string; poster: Media; caption: string }> = ({
  title,
  id,
  tone,
  text,
  list,
  src,
  poster,
  caption,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split split-video">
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
      </div>
      <figure>
        <video aria-label={title} controls height={poster.height} playsInline poster={poster.url} preload="none" src={src} width={poster.width}>
          <a href={src}>Deschideți filmul</a>
        </video>
        <figcaption>{joined(caption)}</figcaption>
      </figure>
    </div>
  </section>
)
