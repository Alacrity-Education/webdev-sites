import Link from 'next/link'
import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** Regions that lead to the list of recommended places, with a few names from each. */
export const PlacesTeaser: React.FC<{ title: string; text: string[]; items: { label: string; href: string; text: string }[]; actions: Action[] }> = ({
  title,
  text,
  items,
  actions,
}) => (
  <section className="band">
    <div className="wrap places-teaser">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <ul className="link-rows">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href}>
              <strong>{i.label}</strong>
              <span>{joined(i.text)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
