import React from 'react'
import { A, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Trade = { title: string; text: string[]; image: Media; link: Action }

/** The company's two trades, side by side. */
export const Trades: React.FC<{ items: Trade[] }> = ({ items }) => (
  <section className="band">
    <div className="wrap trades">
      {items.map((t) => (
        <div key={t.title}>
          <Picture media={t.image} />
          <div>
            <h2>{joined(t.title)}</h2>
            <Paragraphs text={t.text} />
            <p>
              <A className="more" href={t.link.href}>
                {t.link.label}
              </A>
            </p>
          </div>
        </div>
      ))}
    </div>
  </section>
)
