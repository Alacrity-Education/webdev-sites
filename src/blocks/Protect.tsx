import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Action, Photo as PhotoData } from '@/types'

type Props = {
  title: string
  home: { title: string; text: string[]; actions: Action[] }
  business: { title: string; items: { title: string; text: string; href: string; image: PhotoData }[] }
}

/** The two doors of the company's front page: the home, and the four kinds of business. */
export const Protect: React.FC<Props> = ({ title, home, business }) => (
  <section className="band">
    <div className="wrap">
      <h2>{joined(title)}</h2>
      <div className="protect">
        <div className="protect-home">
          <h3>{joined(home.title)}</h3>
          <Paragraphs text={home.text} />
          <Buttons actions={home.actions} />
        </div>
        <ul aria-label={business.title} className="protect-business">
          {business.items.map((i) => (
            <li key={i.href}>
              <Photo photo={i.image} />
              <div>
                <h3>
                  <A href={i.href}>{joined(i.title)}</A>
                </h3>
                <p>{joined(i.text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
)
