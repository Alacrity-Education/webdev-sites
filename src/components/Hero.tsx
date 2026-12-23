import React from 'react'
import type { Hero as HeroData, Lang } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { WallDrawing } from './WallDrawing'

const LABEL = {
  ro: 'Desen: un perete în secțiune. Cablurile, tubulatura și conducta trec prin goluri etanșate, iar focul rămâne de cealaltă parte.',
  en: 'Drawing: a wall in section. Cables, a duct and a pipe pass through sealed openings, and the fire stays on the other side.',
}

/** Top of a page. The front page has the wall with sealed openings. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang; home?: boolean }> = ({ hero, lang, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
    <div className="wrap">
      <div className="hero-text">
        {hero.up && (
          <p className="up">
            <A href={hero.up.href}>{hero.up.label}</A>
          </p>
        )}
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {home && <WallDrawing label={LABEL[lang]} />}
  </section>
)
