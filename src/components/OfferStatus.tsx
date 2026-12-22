'use client'
import React from 'react'
import { formatRange } from '@/lib/dates'
import { offerState } from '@/lib/offers'
import { useNow } from '@/lib/useNow'
import type { SpecialOffer } from '@/types'

type Dates = Pick<SpecialOffer, 'from' | 'to' | 'fixed' | 'due'>

/** The dates of an offer and, once the day is known, whether it is still ahead, running or over. */
export const OfferDates: React.FC<{ offer: Dates }> = ({ offer }) => {
  const s = offerState(offer, useNow()?.ymd ?? null)
  return (
    <>
      <p className="offer-dates">{formatRange(offer.from, offer.to)}</p>
      <p className="offer-state" data-state={s?.state}>
        {s?.label ?? (offer.fixed ? 'Sosire în prima zi' : 'Perioada ofertei')}
      </p>
    </>
  )
}

export const OfferNote: React.FC<{ offer: Dates }> = ({ offer }) => (
  <p>{offerState(offer, useNow()?.ymd ?? null)?.note ?? 'Sunați ca să aflați dacă mai sunt locuri.'}</p>
)

export type Card = Dates & Pick<SpecialOffer, 'id' | 'title' | 'price' | 'per' | 'summary'> & { href: string }

/** Offers as cards. Those that are over move to the end and say so. */
export const OfferCards: React.FC<{ offers: Card[] }> = ({ offers }) => {
  const today = useNow()?.ymd ?? null
  const over = (o: Card) => offerState(o, today)?.state === 'ended'
  const list = [...offers].sort((a, b) => Number(over(a)) - Number(over(b)))
  return (
    <>
      {today && offers.every(over) && (
        <p className="intro">Ofertele de mai jos s-au încheiat. Pentru cele noi, sunați la pensiune.</p>
      )}
      <ul className="offers">
        {list.map((o) => (
          <li data-ended={over(o) || undefined} key={o.id}>
            <h3>{o.title}</h3>
            <OfferDates offer={o} />
            <p className="offer-price">
              <strong>{o.price}</strong> {o.per}
            </p>
            <p>{o.summary}</p>
            <a href={o.href}>
              Vedeți oferta<span className="sr">: {o.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
