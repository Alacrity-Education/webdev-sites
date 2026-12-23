import React from 'react'
import { joined } from '@/components/Md'
import { Offer, type OfferData } from '@/components/Offer'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Photo = { image: Media; focus?: string; zoom?: number; origin?: string }
type Item = { id: string; name: string; text: string; wide?: boolean; photos: Photo[] }

/** Product groups as cards; a `wide` card takes two columns. `offer` closes the row with how to ask for an offer. */
export const Range: React.FC<SectionProps & { items: Item[]; offer?: OfferData }> = ({ items, offer, ...section }) => (
  <Section {...section}>
    <div className="range">
      {items.map((i) => (
        <article className={i.wide ? 'card wide' : 'card'} id={i.id} key={i.id}>
          <div className="photos">
            {i.photos.map(({ image, ...p }) => (
              <div key={image.id}>
                <Picture media={image} {...p} />
              </div>
            ))}
          </div>
          <div className="card-text">
            <h3>{joined(i.name)}</h3>
            <p>{joined(i.text)}</p>
          </div>
        </article>
      ))}
      {offer && <Offer offer={offer} />}
    </div>
  </Section>
)
