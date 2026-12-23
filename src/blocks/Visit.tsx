import React from 'react'
import { A, joined, Paragraphs } from '@/components/Md'
import { getContact } from '@/data/site'

/** Address and map. The map is drawn from OpenStreetMap data (public/images/harta.svg). */
export async function Visit({ title, text, id }: { title: string; text?: string[]; id?: string }) {
  const c = await getContact()
  return (
    <section className="band tone-pale" id={id}>
      <div className="wrap visit">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
          <p className="address">
            <strong>{c.name}</strong>
            {c.address.map((l) => (
              <span key={l}>{joined(l)}</span>
            ))}
          </p>
          <p>
            <A href={c.mapLink}>Deschideți harta</A>
          </p>
        </div>
        <figure>
          <div className="map">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Hartă: sediul VeerAll, pe Strada Pestalozzi nr. 22, aproape de intersecția cu Strada Ștefan cel Mare" height={620} loading="lazy" src="/images/harta.svg" width={1000} />
            <span aria-hidden="true" className="map-pin">VeerAll, nr.&nbsp;22</span>
            <span aria-hidden="true" className="map-street map-p">Str. Pestalozzi</span>
            <span aria-hidden="true" className="map-street map-s">Str. Ștefan cel Mare</span>
          </div>
          <figcaption>
            Date de hartă: <A href="https://www.openstreetmap.org/copyright">colaboratorii OpenStreetMap</A>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
