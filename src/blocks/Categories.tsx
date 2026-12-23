import React from 'react'
import { A, joined } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Photo as PhotoData } from '@/types'

type Props = { title: string; items: { label: string; text: string; href: string; image?: PhotoData; art?: string }[] }

/** The ten product categories, in the company's order, with its own pictures or one of our drawings (`art`: a symbol of strada.svg). */
export const Categories: React.FC<Props> = ({ title, items }) => (
  <section className="band">
    <div className="wrap">
      <h2 className="sr">{title}</h2>
      <ul className="categories">
        {items.map((i) => (
          <li key={i.href}>
            <div className="category-photo">
              {i.image && <Photo className="" photo={i.image} />}
              {i.art && (
                <svg aria-hidden="true" viewBox="0 40 320 195">
                  <use height="230" href={`/strada.svg#${i.art}`} width="320" />
                </svg>
              )}
            </div>
            <h3>
              <A href={i.href}>{joined(i.label)}</A>
            </h3>
            <p>{joined(i.text)}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
