import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Action, Contact, Media } from '@/types'

/** Address beside a map drawn from OpenStreetMap data. */
export async function StreetMap({ id, title, text, image, action }: { id: string; title: string; text: string; image: Media; action: Action }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band tone-pale" id={id}>
      <div className="wrap map">
        <div className="prose">
          <h2>{title}</h2>
          <p className="address">
            {c.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
          <p>
            <Md>{text}</Md>
          </p>
          <Buttons actions={[action]} />
        </div>
        <figure>
          <Picture media={image} />
          <figcaption>
            Hartă: © contribuitorii <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
