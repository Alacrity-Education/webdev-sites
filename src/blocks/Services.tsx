import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Action, Photo as PhotoData } from '@/types'
import { PlaceholderBox, type PlaceholderProps } from './Placeholder'

type Item = { id: string; title: string; text: string[]; list?: string[]; after?: string[]; topics?: { id: string; label: string }[]; placeholder?: PlaceholderProps; image?: PhotoData; actions?: Action[] }

export const Bullets: React.FC<{ list: string[] }> = ({ list }) => (
  <ul className="bullets">
    {list.map((l) => (
      <li key={l}>
        <Md>{l}</Md>
      </li>
    ))}
  </ul>
)

/** All services on one page, with an index that stays beside them on wide screens. */
export const Services: React.FC<{ items: Item[] }> = ({ items }) => (
  <div className="band services-band">
    <div className="wrap services">
      <nav aria-label="Serviciile de pe această pagină">
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`}>{joined(i.title)}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        {items.map((i) => (
          <section className="prose" id={i.id} key={i.id}>
            <h2>{joined(i.title)}</h2>
            <Paragraphs text={i.text} />
            {i.list && <Bullets list={i.list} />}
            <Paragraphs text={i.after} />
            {i.topics && (
              <ul className="topics">
                {i.topics.map((t) => (
                  <li id={t.id} key={t.id}>
                    {t.label}
                  </li>
                ))}
              </ul>
            )}
            {i.placeholder && <PlaceholderBox {...i.placeholder} />}
            {i.image && <Photo photo={i.image} />}
            <Buttons actions={i.actions} />
          </section>
        ))}
      </div>
    </div>
  </div>
)
