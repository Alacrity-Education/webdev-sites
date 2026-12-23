import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Glasses } from './Glasses'
import { Buttons, joined } from './Md'

export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <>
    {hero.drawing && <Glasses />}
    <section className={hero.drawing ? 'hero' : 'page-head'}>
      <div className="wrap">
        <h1>{joined(hero.title)}</h1>
        <div>
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={hero.actions} />
        </div>
      </div>
    </section>
  </>
)
