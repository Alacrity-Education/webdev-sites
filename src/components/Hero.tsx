import React from 'react'
import { getGlobal } from '@/data/site'
import type { Hero as HeroData, Works } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. At home: the title, the emblem at the edge of the screen and the four kinds of systems. Elsewhere: the title. */
export const Hero: React.FC<{ hero: HeroData }> = async ({ hero }) => {
  const systems = hero.home ? (await getGlobal<Works>('works')).systems : []
  return (
    <section className={hero.home ? 'hero-home' : 'hero-page'}>
      <div className="wrap">
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
        {hero.home && (
          <ul className="tiles">
            {systems.map((s) => (
              <li key={s.id}>
                <a href={`/servicii#${s.id}`}>
                  <Picture eager media={s.photo.image} />
                  <h2>{s.label}</h2>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
