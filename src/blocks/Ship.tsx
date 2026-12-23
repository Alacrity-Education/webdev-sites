import Link from 'next/link'
import React from 'react'
import { A, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

type Item = { title: string; text: string; href: string; x: number; y: number }

/** The services, numbered on the profile of a cargo ship. x and y are per cent of the drawing. On phones only the list has text. */
export const Ship: React.FC<{ title: string; id?: string; intro?: string[]; items: Item[]; more?: Action }> = ({ title, id, intro, items, more }) => (
  <section className="ship" id={id}>
    <div className="wrap">
      <div className="section-head">
        <h2>{joined(title)}</h2>
        <Paragraphs text={intro} />
      </div>
    </div>
    <div aria-hidden="true" className="ship-sea">
      <div className="wrap">
        <div className="ship-drawing">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={380} src="/ship.svg" width={1200} />
          {items.map((i, n) => (
            <span className="ship-no" key={i.title} style={{ left: `${i.x}%`, top: `${i.y}%` }}>
              {n + 1}
            </span>
          ))}
        </div>
      </div>
    </div>
    <div className="wrap">
      <ol className="ship-list">
        {items.map((i, n) => (
          <li key={i.title}>
            <span aria-hidden="true" className="ship-no">
              {n + 1}
            </span>
            <h3>
              <Link href={i.href}>{joined(i.title)}</Link>
            </h3>
            <p>{joined(i.text)}</p>
          </li>
        ))}
      </ol>
      {more && (
        <A className="more" href={more.href}>
          {more.label}
        </A>
      )}
    </div>
  </section>
)
