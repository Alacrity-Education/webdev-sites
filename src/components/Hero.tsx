import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** `home`: the drawing made from the logo's green ring and red stripes stands beside the title. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div>
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead"><Md>{hero.lead}</Md></p>}
        <Buttons actions={hero.actions} />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {home && <img alt="" className="drawing" height={820} src="/desen.svg" width={920} />}
    </div>
  </section>
)
