import React from 'react'

import { Buttons, type Common, Missing, nb, type Piece, Pieces, Section } from '@/components/ui'

import { Until } from './Until'

type Offer = {
  id?: string
  figure: string
  title: string
  body: Piece[]
  links?: { label: string; href: string }[]
  /** What the hotel has not published about this offer. */
  missing?: string
  /** Last day of the offer; later the text in `ended` takes the place of the details. */
  until?: string
  ended?: string
}

/** The hotel's current offers side by side. The figure is the published one. */
export const Offers: React.FC<Common & { items: Offer[] }> = ({ items, ...rest }) => (
  <Section {...rest}>
    <ul className="offers">
      {items.map((o) => {
        const details = (
          <>
            <p className="offer__figure">{nb(o.figure)}</p>
            <div className="prose">
              <Pieces items={o.body} lang={rest.lang} />
            </div>
            <Missing text={o.missing} lang={rest.lang} />
            <Buttons links={o.links} lang={rest.lang} />
          </>
        )
        return (
          <li key={o.title} id={o.id} className="offer">
            <h3>{nb(o.title)}</h3>
            {o.until ? (
              <Until day={o.until} ended={<p>{nb(o.ended ?? '')}</p>}>
                {details}
              </Until>
            ) : (
              details
            )}
          </li>
        )
      })}
    </ul>
  </Section>
)
