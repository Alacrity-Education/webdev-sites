import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import { getPage } from '@/data/site'
import type { Action, Photo } from '@/types'
import type { Place } from './Works'

/** Home page: the localities of the references page, read from it so that the two always agree. */
export const Places = async ({ title, text, photos, actions }: { title: string; text: string[]; photos: Photo[]; actions?: Action[] }) => {
  const works = (await getPage('referinte'))!.layout.find((b) => b.blockType === 'works')!
  const places = works.places as Place[]
  return (
    <section className="band">
      <div className="wrap stack">
        <div className="section-head">
          <h2>{joined(title.replace('{n}', String(places.length)))}</h2>
          <Paragraphs text={text} />
        </div>
        <ul className="places">
          {places.map((p) => (
            <li key={p.id}>
              <A href={`/referinte#${p.id}`}>{p.name}</A>
            </li>
          ))}
        </ul>
        <div className="gallery">
          {photos.map((p) => (
            <Captioned key={p.image.id} photo={p} />
          ))}
        </div>
        <Buttons actions={actions} />
      </div>
    </section>
  )
}
