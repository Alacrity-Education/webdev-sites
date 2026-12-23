import React from 'react'
import { joined, Md } from '@/components/Md'

type Item = { title: string; date: string; iso: string; text: string; id: string }

/** Dated texts of the news page. */
export const Articles: React.FC<{ items: Item[] }> = ({ items }) => (
  <section className="band">
    <div className="wrap articles">
      {items.map((i) => (
        <article id={i.id} key={i.id}>
          <time dateTime={i.iso}>{joined(i.date)}</time>
          <div>
            <h2>{joined(i.title)}</h2>
            <p>
              <Md>{i.text}</Md>
            </p>
          </div>
        </article>
      ))}
    </div>
  </section>
)
