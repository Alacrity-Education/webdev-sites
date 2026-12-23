import React from 'react'
import { Picture } from '@/components/ui'
import { getSite } from '@/data/site'
import type { Action, Media } from '@/types'
import { tel } from '@/utilities/site'

/** First screen of the home page: the photo, then a white half with the title and a black half with the two numbers people call most. */
export const Hero = async ({ title, lead, image, calls }: { title: string; lead: string; image: Media; calls: { unit: string; title: string; more: Action }[] }) => {
  const { units } = await getSite()
  return (
    <section className="hero">
      <Picture className="hero-photo" eager media={image} />
      <div className="hero-halves">
        <div className="hero-text">
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
        </div>
        <ul className="hero-calls">
          {calls.map((c) => {
            const { number } = units.find((u) => u.id === c.unit)!.phones[0]!
            return (
              <li key={c.unit}>
                <span>{c.title}</span>
                <a className="hero-number" href={tel(number)}>
                  {number}
                </a>
                <a href={c.more.href}>{c.more.label}</a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
