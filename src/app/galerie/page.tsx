import React from 'react'
import { PageHead, Photo } from '@/components/Bits'
import { pageMeta } from '@/site/meta'
import type { PhotoName } from '@/site/photos'

export const metadata = pageMeta('Galerie', 'Fotografii din service-ul Auto-Dom Luduș: atelierul, cabina de vopsit, platforma auto și curtea cu terasă.')

const groups: { title: string; items: [PhotoName, string][] }[] = [
  {
    title: 'Clădirea',
    items: [
      ['hala', 'Porțile atelierului'],
      ['fata', 'Atelierul și clădirea cu firma Auto-Dom'],
      ['lateral', 'Hala, din lateral'],
    ],
  },
  {
    title: 'În atelier',
    items: [
      ['masini', 'Reparație la un autoturism'],
      ['capota', 'Mașini în lucru'],
      ['roata', 'Lucru la roată'],
    ],
  },
  {
    title: 'Vopsitoria',
    items: [
      ['cabina', 'Cabina de vopsit'],
      ['interior', 'Interiorul cabinei'],
      ['bare', 'Bare de protecție în cabină'],
    ],
  },
  {
    title: 'Platforma și curtea',
    items: [
      ['platforma', 'Platforma auto'],
      ['terasa', 'Curtea cu terasă'],
      ['trandafiri', 'Trandafirii din curte'],
    ],
  },
]

export default function Gallery() {
  return (
    <>
      <PageHead title="Galerie" />
      {groups.map((g) => (
        <section className={`wrap block${g.items.some(([n]) => n === 'platforma') ? ' wide' : ''}`} key={g.title}>
          <h2>{g.title}</h2>
          <div className="grid">
            {g.items.map(([name, caption]) => (
              <figure key={name}>
                <Photo name={name} />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
