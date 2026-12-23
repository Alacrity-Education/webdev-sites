import React from 'react'
import type { Hero as HeroData } from '@/types'
import { CallPanel } from './Call'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** With `call`: the sign of the headquarters, a red line over a blue band with the number. Otherwise a plain page heading. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <>
    <section className={hero.call ? 'sign' : 'page-head'}>
      <div className="wrap">
        <div>
          <h1>{joined(hero.title)}</h1>
          {hero.lead && <p className="lead"><Md>{hero.lead}</Md></p>}
          <Buttons actions={hero.actions} />
        </div>
        {hero.call && <CallPanel />}
      </div>
    </section>
    {hero.image && (
      <figure className="hero-photo">
        <Picture eager media={hero.image} sizes="(min-aspect-ratio: 19/10) 100vw, max(100vw, 34rem)" />
      </figure>
    )}
  </>
)
