import React from 'react'
import type { Action } from '@/types'
import { Buttons, joined } from './Md'

export type OfferData = { title: string; text: string; actions: Action[] }

/** How to ask for an offer: phone and e-mail on a green panel. */
export const Offer: React.FC<{ offer: OfferData }> = ({ offer }) => (
  <div className="offer wide">
    <h3>{offer.title}</h3>
    <p>{joined(offer.text)}</p>
    <Buttons actions={offer.actions} />
  </div>
)
