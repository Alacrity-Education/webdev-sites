import React from 'react'
import { A, Bullets, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Action, Photo as PhotoData } from '@/types'
import { PlaceholderBox, type PlaceholderProps } from './Placeholder'

type Product = { name: string; text?: string; list?: string[]; price?: string; note?: string; status?: string; href: string }
type Group = { id: string; title: string; text?: string[]; image?: PhotoData; products?: Product[]; actions?: Action[]; placeholder?: PlaceholderProps }

/** Products by group: heading and picture on the left, one ruled row per product on the right. */
export const Catalog: React.FC<{ note?: string; groups: Group[] }> = ({ note, groups }) => (
  <div className="band catalog">
    <div className="wrap">
      {note && (
        <p className="price-note">
          <Md>{note}</Md>
        </p>
      )}
      {groups.map((g) => (
        <section className="group" id={g.id} key={g.id}>
          <div className="group-head">
            <h2>{joined(g.title)}</h2>
            {g.image && <Photo photo={g.image} />}
          </div>
          <div className="group-body">
            <Paragraphs text={g.text} />
            {g.products && (
              <ul className="products">
                {g.products.map((p) => (
                  <li key={p.name}>
                    <div>
                      <h3>{joined(p.name)}</h3>
                      <Paragraphs text={p.text ? [p.text] : []} />
                      {p.list && <Bullets list={p.list} />}
                    </div>
                    <div className="buy">
                      <p className={p.price ? 'price' : 'price ask'}>{p.price ?? 'Preț la cerere'}</p>
                      {p.note && <p>{joined(p.note)}</p>}
                      {p.price && <p>Sunați pentru prețul actual</p>}
                      {p.status && <p className="status">{p.status}</p>}
                      <p>
                        <A href={p.href}>
                          Vedeți în magazin<span className="sr">: {p.name}</span>
                        </A>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {g.placeholder && <PlaceholderBox {...g.placeholder} />}
            <Buttons actions={g.actions} />
          </div>
        </section>
      ))}
    </div>
  </div>
)
