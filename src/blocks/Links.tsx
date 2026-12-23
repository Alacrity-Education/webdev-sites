import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Action, Photo as PhotoData } from '@/types'

type Props = { title: string; items: { label: string; text: string; href: string }[]; actions?: Action[]; image: PhotoData }

/** The services on the front page: one row each, leading to its section. */
export const Links: React.FC<Props> = ({ title, items, actions, image }) => (
  <section className="band">
    <div className="wrap links-grid">
      <div className="links-side">
        <h2>{joined(title)}</h2>
        <Photo photo={image} />
      </div>
      <div>
        <ul className="links">
          {items.map((i) => (
            <li key={i.label}>
              <A href={i.href}>{joined(i.label)}</A>
              <span>{joined(i.text)}</span>
            </li>
          ))}
        </ul>
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
