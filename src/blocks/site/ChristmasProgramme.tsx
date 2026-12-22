'use client'
import React from 'react'

import { dayNumber, formatRange, monthName } from '@/components/site/dates'
import { useNow } from '@/components/site/useNow'
import type { Img, LinkItem, Programme } from '@/components/site/content'
import { A, Photo } from '@/components/site/ui'

const nbsp = (s: string) => s.replace(/ /g, '\u00a0')

/** While prerendering only the dates are shown; the state is worked out in Romanian time. */
export const ChristmasProgramme: React.FC<{
  invitation: string
  items: Programme['items']
  phone: LinkItem
  page?: boolean
  image?: Img
}> = ({ invitation, items, phone, page, image }) => {
  const today = useNow()?.ymd
  const start = items.map((i) => i.start).sort()[0]!
  const end = items.map((i) => i.end).sort().at(-1)!
  const ended = !!today && today > end
  const state = (i: Programme['items'][number]) => {
    if (!today) return null
    if (today > i.end) return 'Încheiat'
    if (today < i.start) return nbsp(`Începe pe ${dayNumber(i.start)} ${monthName(i.start)}`)
    if (today === i.end) return 'Astăzi, ultima zi'
    return `În desfășurare, până pe ${nbsp(`${dayNumber(i.end)} ${monthName(i.end)}`)}`
  }
  return (
    <div className={image ? (page ? 'split split--poster' : 'split') : undefined}>
      <div>
        <h2 className="heading">
          {ended ? 'Programul de Crăciun 2026 s-a încheiat' : 'Programul de Crăciun la Hanul Călăreților'}
        </h2>
        <p className="lead">
          {ended
            ? `Programul a fost anunțat pentru ${nbsp(formatRange(start, end))}. Pentru evenimentele următoare, sunați la recepție: `
            : `${invitation} Pentru detalii, sunați la recepție: `}
          <a href={phone.href}>{phone.label}</a>.
        </p>
        <ul className="programme">
          {items.map((i) => (
            <li key={i.title} data-ended={(!!today && today > i.end) || undefined}>
              <p className="programme__dates">{nbsp(formatRange(i.start, i.end))}</p>
              <div>
                <h3>{i.title}</h3>
                {i.text && <p>{i.text}</p>}
                {state(i) && <p className="programme__state">{state(i)}</p>}
              </div>
            </li>
          ))}
        </ul>
        {!page && (
          <p className="buttons">
            <A href="/noutati" className="button button--line">
              {ended ? 'Vedeți ce a cuprins programul' : 'Vedeți programul de Crăciun'}
            </A>
          </p>
        )}
      </div>
      {image && (
        <figure>
          <Photo image={image} />
          {page && <figcaption>Afișul programului, de pe site-ul centrului.</figcaption>}
        </figure>
      )}
    </div>
  )
}
