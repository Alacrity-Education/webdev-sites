import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media, Pipe } from '@/types'

type Service = { id: string; pipe: Pipe; title: string; text?: string[]; items?: string[]; media?: Media; caption?: string }

/** One row for each kind of installation, on the pipe that stands for it on the home page. */
export const Services: React.FC<{ items: Service[] }> = ({ items }) => (
  <section className="band services">
    <div className="wrap">
      {items.map((s) => (
        <article className={`service service-${s.pipe}`} id={s.id} key={s.id}>
          <h2>{joined(s.title)}</h2>
          <div className="service-body">
            <Paragraphs text={s.text} />
            {s.items && (
              <ul className="bullets">
                {s.items.map((i) => (
                  <li key={i}>
                    <Md>{i}</Md>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {s.media && (
            <figure>
              <Picture media={s.media} />
              {s.caption && <figcaption>{joined(s.caption)}</figcaption>}
            </figure>
          )}
        </article>
      ))}
    </div>
  </section>
)
