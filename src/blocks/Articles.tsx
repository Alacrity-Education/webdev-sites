import Link from 'next/link'
import React from 'react'
import { Img } from '@/components/Img'
import type { Media } from '@/types'
import { type Head, Section } from './Section'

type Item = { title: string; text: string; href: string; image: Media; offer?: boolean }

/** The list of articles. The December offer says so when it has ended. */
export async function Articles({ items, ...head }: Head & { items: Item[] }) {
  return (
    <Section {...head}>
      <ul className="articles">
        {items.map((a) => (
          <li className={`card${a.offer ? ' offer-on' : ''}`} key={a.href}>
            <Img m={{ ...a.image, alt: '' }} />
            <div>
              <h2>
                <Link href={a.href}>{a.title}</Link>
              </h2>
              <p>{a.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
