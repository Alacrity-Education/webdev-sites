import Link from 'next/link'
import React from 'react'
import type { Action, Media } from '@/types'
import { getTrails } from '@/data/site'
import { A, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Waymark } from '@/components/Waymark'

/** Trails as the arrows on a mountain signpost: paint mark, destination, walking time. */
export const SignpostBlock: React.FC<{ title: string; text: string[]; image: Media; trails: number[]; action: Action }> = async ({ title, text, image, trails, action }) => {
  const all = await getTrails()
  return (
    <section className="signpost">
      <Picture media={image} className="signpost-image" />
      <div className="wrap signpost-grid">
        <div>
          <h2>{title}</h2>
          <Paragraphs text={text} />
          <p className="actions">
            <A href={action.href} className="arrow arrow-smile">
              {action.label}
            </A>
          </p>
        </div>
        <ul className="plates plates-post">
          {trails.map((n) => {
            const t = all.find((x) => x.number === n)
            if (!t) throw new Error(`signpost: there is no trail ${n}`)
            return (
              <li key={n}>
                <Link href={`/trasee/${n}`} className="plate">
                  <Waymark mark={t.waymark} />
                  <strong>{t.to}</strong>
                  <span className="plate-from">din {t.from}</span>
                  <span className="plate-time">{t.summer}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
