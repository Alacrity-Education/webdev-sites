import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

type Item = { name: string; qty?: string; text?: string; price: string }
type Group = { id: string; title: string; image?: Media; text?: string[]; items?: Item[] }

/** The delivery menu: links to every category, then each category with its dishes and prices. */
export const PriceList: React.FC<{ title: string; intro: string[]; groups: Group[] }> = ({ title, intro, groups }) => (
  <section className="band" id="meniu">
    <div className="wrap stack">
      <div className="section-head">
        <h2>{joined(title)}</h2>
        {intro.map((t) => (
          <p key={t}>
            <Md>{t}</Md>
          </p>
        ))}
      </div>
      <nav aria-label="Categorii din meniu">
        <ul className="chips">
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`}>{g.title}</a>
            </li>
          ))}
        </ul>
      </nav>
      {groups.map((g) => (
        <section className="menu-group" id={g.id} key={g.id}>
          <div className="menu-head">
            <h3>{g.title}</h3>
            {g.image && <Picture className="tile" media={g.image} />}
          </div>
          <div>
            {g.text && (
              <div className="menu-text">
                {g.text.map((t) => (
                  <p key={t}>
                    <Md>{t}</Md>
                  </p>
                ))}
              </div>
            )}
            {g.items && (
              <ul className="dishes">
                {g.items.map((i) => (
                  <li key={i.name + i.qty}>
                    <div>
                      <strong>{joined(i.name)}</strong>
                      {i.qty && <span className="qty"> {joined(i.qty)}</span>}
                      {i.text && <p>{joined(i.text)}</p>}
                    </div>
                    <span className="price">{joined(i.price)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </div>
  </section>
)
