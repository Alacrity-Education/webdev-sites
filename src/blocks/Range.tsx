import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; id?: string; items: { title: string; text: string }[]; photo: Media; more?: Action }

/** What the company makes, as a list in large type beside one photo. */
export const Range: React.FC<Props> = ({ title, id, items, photo, more }) => (
  <section className="band range" id={id}>
    <div className="wrap range-grid">
      <Picture media={photo} />
      <div>
        <h2>{joined(title)}</h2>
        <ul>
          {items.map((i) => (
            <li key={i.title}>
              <h3>{joined(i.title)}</h3>
              <p>
                <Md>{i.text}</Md>
              </p>
            </li>
          ))}
        </ul>
        {more && (
          <A className="more" href={more.href}>
            {more.label}
          </A>
        )}
      </div>
    </div>
  </section>
)
