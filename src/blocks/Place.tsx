import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Contact details beside the map. */
export const Place: React.FC<{ title: string; items: Fact[]; image: Media; actions?: Action[] }> = ({ title, items, image, actions }) => (
  <section className="band">
    <div className="wrap split split-top">
      <div>
        <h2 className="mb">{joined(title)}</h2>
        <FactList items={items} />
      </div>
      <figure className="map">
        <Picture media={image} />
        <figcaption>
          Date hartă © <a href="https://www.openstreetmap.org/copyright">contribuitorii OpenStreetMap</a>
        </figcaption>
        <Buttons actions={actions} quiet />
      </figure>
    </div>
  </section>
)
