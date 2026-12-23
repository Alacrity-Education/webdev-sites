import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import { SignIcon, type SignName } from '@/components/Sign'
import type { Photo as PhotoData } from '@/types'

type Part = { title?: string; text?: string[]; list?: string[]; after?: string[]; image?: PhotoData }
type Item = { id: string; sign: SignName; title: string; parts: Part[] }

export const Bullets: React.FC<{ list: string[] }> = ({ list }) => (
  <ul className="bullets">
    {list.map((l) => (
      <li key={l}>
        <Md>{l}</Md>
      </li>
    ))}
  </ul>
)

/** All fields of work on one page, with an index that stays beside them on wide screens. */
export const Services: React.FC<{ items: Item[] }> = ({ items }) => (
  <div className="band">
    <div className="wrap services">
      <nav aria-label="Domeniile de pe această pagină">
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
          <section className="service" id={i.id} key={i.id}>
            <SignIcon name={i.sign} />
            <div className="prose">
              <h2>{joined(i.title)}</h2>
              {i.parts.map((p, n) => (
                <React.Fragment key={n}>
                  {p.title && <h3>{joined(p.title)}</h3>}
                  <Paragraphs text={p.text} />
                  {p.list && <Bullets list={p.list} />}
                  <Paragraphs text={p.after} />
                  {p.image && <Photo photo={p.image} />}
                </React.Fragment>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  </div>
)
