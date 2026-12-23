import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getGlobal } from '@/data/site'
import type { Action, Contact } from '@/types'

/** Address and phones beside a map of the industrial park, drawn from OpenStreetMap. */
export async function Location({ title, form }: { title?: string; form?: Action }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band">
      <div className="wrap location">
        <address>
          {title && <h2>{title}</h2>}
          <p>
            {c.address.map((l) => (
              <span key={l}>{joined(l)}</span>
            ))}
          </p>
          <Phones phones={c.phones} />
          <p>Sunați înainte de a veni.</p>
          <Buttons actions={form ? [form, c.map] : [c.map]} quiet={!form} />
        </address>
        <figure>
          <div className="map">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Hartă: parcul industrial HOLROM este la nord de DN19, între Satu Mare și drumul județean DJ194B" height={720} loading="lazy" src="/harta.svg" width={1200} />
            <span className="map-road">DN19</span>
            <span className="map-park">Parcul industrial HOLROM</span>
            <span className="map-east">spre Satu Mare →</span>
          </div>
          <figcaption>
            Date hartă: <A href="https://www.openstreetmap.org/copyright">contribuitorii OpenStreetMap</A>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
