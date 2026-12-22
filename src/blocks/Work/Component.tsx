import React from 'react'
import type { Media } from '@/types'
import { A, Md } from '@/components/Md'
import { Figure } from '@/components/Picture'

export const WorkBlock: React.FC<{ title: string; intro: string; image: Media; items: { title: string; text: string; href: string }[] }> = ({ title, intro, image, items }) => (
  <section className="band">
    <div className="wrap work">
      <div className="work-head">
        <h2>{title}</h2>
        <p className="lead">{intro}</p>
        <Figure media={image} sizes="(min-width: 900px) 40vw, 100vw" />
      </div>
      <ul className="work-rows">
        {items.map((i) => (
          <li key={i.href}>
            <h3>
              <A href={i.href}>{i.title}</A>
            </h3>
            <p>
              <Md>{i.text}</Md>
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
