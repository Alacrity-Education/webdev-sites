import type { Metadata } from 'next'
import React from 'react'
import { PageHead, Photo } from '@/components/Bits'
import type { PhotoName } from '@/site/photos'

export const metadata: Metadata = {
  title: 'Galerie foto',
  description: 'Fotografii cu stația ITP, clădirea service-ului auto și magazinul de piese Automarc din Bistrița.',
}

const groups: { title: string; photos: PhotoName[] }[] = [
  { title: 'Stația ITP', photos: ['itp'] },
  { title: 'Service auto, ianuarie 2014', photos: ['front', 'left', 'side'] },
  { title: 'Magazinul de piese, iarna 2011–2012', photos: ['shop', 'counter', 'wipers', 'filters', 'oil1', 'oil2'] },
]

export default function Gallery() {
  return (
    <>
      <PageHead title="Galerie foto" />
      {groups.map((g, i) => (
        <section className={i ? 'wrap block' : 'wrap first'} key={g.title}>
          <h2>{g.title}</h2>
          <div className={g.photos.length > 1 ? 'gallery' : 'gallery one'}>
            {g.photos.map((p) => (
              <Photo key={p} name={p} />
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
