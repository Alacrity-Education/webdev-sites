import React from 'react'
import { joined } from '@/components/Md'
import { Cell } from '@/components/Scene'
import { getGlobal } from '@/data/site'
import type { Contact, Product } from '@/types'
import { Bullets } from './Bullets'
import { PlaceholderBox, type PlaceholderProps } from './Placeholder'

/** The six product groups, each with its part of the drawing and a ready e-mail. */
export async function Products({ lists, placeholder }: { lists: Record<string, string[]>; placeholder: PlaceholderProps }) {
  const [{ items }, c] = await Promise.all([getGlobal<{ items: Product[] }>('products'), getGlobal<Contact>('contact')])
  return (
    <section className="band">
      <div className="wrap stack">
        <ul className="products">
          {items.map((p) => (
            <li id={p.id} key={p.id}>
              <Cell art={p.art} />
              <div>
                <h2>{joined(p.title)}</h2>
                {lists[p.id] && <Bullets list={lists[p.id]!} />}
                <p>
                  <a href={`mailto:${c.email}?subject=${encodeURIComponent(`Enquiry: ${p.title}`)}`}>
                    Ask for details<span className="sr"> about {p.title}, by e-mail</span>
                  </a>
                </p>
              </div>
            </li>
          ))}
        </ul>
        <PlaceholderBox {...placeholder} />
      </div>
    </section>
  )
}
