import React from 'react'
import { getServices } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Tooth } from './Tooth'

/** The front page opens with a row of teeth, each a link to a service; every other page has a plain title. */
export const Hero: React.FC<{ hero: HeroData }> = async ({ hero }) => (
  <section className={hero.teeth ? 'hero' : 'page-head'}>
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      <div className="stack">
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {hero.teeth && (
      <nav aria-label="Servicii">
        <ul className="teeth">
          {(await getServices()).map((s) => (
            <li key={s.id}>
              <a href={`/servicii#${s.id}`}>
                <Tooth kind={s.tooth} />
                <span>{s.short}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    )}
  </section>
)
