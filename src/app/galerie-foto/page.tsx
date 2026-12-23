import React from 'react'
import { Out, PageHead, Photo } from '@/components/Bits'
import { official } from '@/site/company'
import { pageMeta } from '@/site/meta'
import { photos, type PhotoItem } from '@/site/photos'

export const metadata = pageMeta('Galerie foto', 'Echipa MCC AutoGlass la lucru: aplicarea adezivului și montarea parbrizului.')

const Row = ({ items }: { items: [PhotoItem, string][] }) => (
  <ul className="gallery">
    {items.map(([p, caption]) => (
      <li key={p.src}>
        <figure>
          <Photo photo={p} />
          <figcaption>{caption}</figcaption>
        </figure>
      </li>
    ))}
  </ul>
)

export default function Page() {
  return (
    <>
      <PageHead title="Galerie foto">
        <p className="lead">Echipa noastră la lucru.</p>
      </PageHead>
      <section className="wrap block">
        <h2>Aplicarea adezivului</h2>
        <Row
          items={[
            [photos.adhesive, 'Adezivul se aplică pe rama parbrizului'],
            [photos.adhesiveFront, 'Aceeași operație, la un SUV cu fața demontată'],
          ]}
        />
      </section>
      <section className="wrap block">
        <h2>Montarea parbrizului</h2>
        <Row
          items={[
            [photos.suvFront, 'Parbrizul este ținut cu ventuze'],
            [photos.suvSide, 'În față, pistolul pentru adeziv'],
            [photos.coupe, 'Doi oameni așază geamul'],
            [photos.coupeFront, 'Aceeași mașină, văzută din față'],
          ]}
        />
        <p>
          <Out href={`${official}galerie%20foto.html`}>Toate fotografiile, pe mccautoglass.ro</Out>
        </p>
      </section>
      <section className="tint">
        <div className="wrap block">
          <h2>Echipa noastră</h2>
          <p>
            MCC AutoGlass S.R.L. a luat ființă în 2008, având la bază experiența de peste <span className="nb">15 ani</span> a
            echipei care formează această societate.
          </p>
          <p>Datorită experienței cumulate de-⁠a lungul timpului, pentru noi nu există nicio provocare în universul parbrizelor.</p>
        </div>
      </section>
    </>
  )
}
