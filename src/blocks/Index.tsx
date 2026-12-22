import Link from 'next/link'
import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Row = { title: string; text?: string; href: string }

/** A short list of works beside one photo; each row leads to the work on the references page. */
export const Index: React.FC<{ title: string; text?: string[]; rows: Row[]; image: Media; focus?: string; caption?: string; actions?: Action[] }> = ({
  title,
  text,
  rows,
  image,
  focus,
  caption,
  actions,
}) => (
  <section className="band">
    <div className="wrap split split-top">
      <div className="works">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <ul className="index">
          {rows.map((r) => (
            <li key={r.href}>
              <Link href={r.href}>
                <strong>{joined(r.title)}</strong>
                {r.text && <span>{joined(r.text)}</span>}
              </Link>
            </li>
          ))}
        </ul>
        <Buttons actions={actions} quiet />
      </div>
      <figure>
        <Picture focus={focus} media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
