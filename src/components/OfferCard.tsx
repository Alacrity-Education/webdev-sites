'use client'
import Link from 'next/link'
import React from 'react'
import { SOURCE, tight } from '@/site/strings'
import type { Deal, Listing } from '@/types'
import { toggleSaved, useSaved } from './saved'
import { Tower } from './Tower'

const euro = (n: number) => `${n.toLocaleString('ro-RO')}\u00a0€`
/** The price for the list the offer stands in first, then the other one. */
const prices = ({ s, r }: Listing, deal?: Deal): [string, string?] => {
  const sale = s ? euro(s) : undefined
  const rent = r ? `${euro(r)} / lună` : undefined
  if (deal === 'i') return [rent ?? 'Preț la cerere', sale && `sau vânzare: ${sale}`]
  if (deal === 'v') return [sale ?? 'Preț la cerere', rent && `sau închiriere: ${rent}`]
  return sale ? [sale, rent && `sau închiriere: ${rent}`] : [rent ?? 'Preț la cerere']
}

export const Star = ({ on }: { on?: boolean }) => (
  <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
    <path d="M12 2.8l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.6l-5.9 3.2 1.2-6.5L2.5 9.7l6.6-.9z" fill={on ? '#faeb03' : 'none'} stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
  </svg>
)

export const SaveButton: React.FC<{ offer: Listing }> = ({ offer }) => {
  const on = useSaved().some((o) => o.id === offer.id)
  return (
    <button aria-label={`Salvează oferta: ${offer.t}`} aria-pressed={on} className="save" onClick={() => toggleSaved(offer)} type="button">
      <Star on={on} />
      {on ? 'Salvată' : 'Salvează'}
    </button>
  )
}

export const OfferCard: React.FC<{ offer: Listing; deal?: Deal }> = ({ offer, deal }) => {
  const [price, other] = prices(offer, deal)
  const facts = [
    offer.c && (offer.c === 1 ? '1 cameră' : `${offer.c}${offer.c % 100 > 19 ? ' de' : ''} camere`),
    offer.m && `${offer.m.toLocaleString('ro-RO')} m²`,
    offer.d && `deschidere ${offer.d} m`,
    offer.e,
  ].filter(Boolean)
  const body = (
    <>
      <span className="card-photo">
        {offer.i ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="" decoding="async" height={200} loading="lazy" src={`${SOURCE}galleries/properties/${offer.i}_.jpg`} width={300} />
        ) : (
          <Tower />
        )}
      </span>
      <span className="card-title">{offer.t}</span>
    </>
  )
  return (
    <li className="card">
      <h2>
        {offer.x ? (
          <Link href={`/oferte/${offer.id}`}>{body}</Link>
        ) : (
          <a href={`${SOURCE}${offer.u}+${offer.id}`}>
            {body}
            <span className="sr"> (pe alt site)</span>
          </a>
        )}
      </h2>
      <p>{[offer.o ?? 'București', offer.z].filter(Boolean).join(', ')}</p>
      {facts.length > 0 && <p>{tight(facts.join(', '))}</p>}
      <p className="card-price">
        {price}
        {other && <span>{other}</span>}
      </p>
      <div className="card-foot">
        <span>ID {offer.id}</span>
        <SaveButton offer={offer} />
      </div>
    </li>
  )
}
