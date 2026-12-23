import React from 'react'
import { getClinic, getGlobal } from '@/data/site'
import type { Floors, Hero as HeroData } from '@/types'
import { A, Buttons, joined } from './Md'
import { Picture } from './Picture'
import { MAP } from './Place'

/** The building and what is on each floor. Rows follow the floors in the photo; the last one is the street. */
const Directory = async () => {
  const [{ photo, floors }, { address }] = await Promise.all([getGlobal<Floors>('floors'), getClinic()])
  return (
    <div className="building">
      <div className="building-photo">
        <Picture eager media={photo} />
      </div>
      <dl className="floors">
        {floors.map((f) => (
          <div key={f.name}>
            <dt>{f.name}</dt>
            <dd>
              <ul>
                {f.items.map((i) => (
                  <li key={i.label}>
                    <A href={i.href}>{i.label}</A>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
        <div className="street">
          <dt>Adresa</dt>
          <dd>
            {address.street.replace(/ (?=nr|11|Ros)/g, ' ')}, Roman. <A href={MAP}>Caută pe hartă</A>
          </dd>
        </div>
      </dl>
    </div>
  )
}

export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.directory ? 'hero' : 'page-head'}>
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      <div className="hero-text">
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
      {hero.directory && <Directory />}
    </div>
  </section>
)
