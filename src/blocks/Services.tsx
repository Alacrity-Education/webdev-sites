import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Photo } from '@/types'

type Service = {
  id: string
  title: string
  text: string[]
  /** A large photo, beside the text. */
  photo?: Photo
  /** Small photos (182 px wide where they are published), in a row under the text. */
  thumbs?: Photo[]
  missing?: string
}

/** Every service on one page, with the list of services at the left, as on the company's site. */
export const Services: React.FC<{ navTitle: string; items: Service[] }> = ({ navTitle, items }) => (
  <div className="wrap services">
    <nav aria-label={navTitle} className="services-nav">
      <ul>
        {items.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>{s.title}</a>
          </li>
        ))}
      </ul>
    </nav>
    <div>
      {items.map((s) => (
        <section className={s.photo ? 'service service-photo' : 'service'} id={s.id} key={s.id}>
          <div className="prose">
            <h2>{joined(s.title)}</h2>
            <Paragraphs text={s.text} />
          </div>
          {s.photo && <Picture focus={s.photo.focus} media={s.photo.image} />}
          {s.thumbs && (
            <div className="thumbs">
              {s.thumbs.map((t) => (
                <Picture key={t.image.id} media={t.image} />
              ))}
            </div>
          )}
          {s.missing && (
            <p className="missing">
              <strong>De completat:</strong> <Md>{s.missing}</Md>
            </p>
          )}
        </section>
      ))}
    </div>
  </div>
)
