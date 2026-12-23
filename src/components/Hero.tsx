import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'

/** Front page: a panel in the brand colour, with the L of the logo behind the text, and the photo up to the edge of the screen. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.image ? 'hero' : 'page-head'}>
    <div className={hero.image ? 'hero-panel' : 'wrap'}>
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} />
    </div>
    {hero.image && (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt={hero.image.alt} className="hero-photo" fetchPriority="high" height={hero.image.height} src={hero.image.url} width={hero.image.width} />
    )}
  </section>
)
