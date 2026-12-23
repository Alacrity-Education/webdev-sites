import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Top of a page. The front page is built like the company's logo: a field (here the photograph),
 *  the white and red wave, and the indigo field with the title. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const title = <h1>{joined(hero.title)}</h1>
  const lead = hero.lead && (
    <p className="lead">
      <Md>{hero.lead}</Md>
    </p>
  )
  if (home && hero.image)
    return (
      <section className="hero-home">
        <div className="hero-photo">
          <Picture media={hero.image} priority />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="wave" height={53} src="/val.svg" width={221} />
        </div>
        <div className="hero-field">
          {title}
          <div>
            {lead}
            <Buttons actions={hero.actions} />
          </div>
        </div>
      </section>
    )
  const tall = hero.image && hero.image.height > hero.image.width
  return (
    <section className="hero">
      <div className={`wrap${hero.image ? ` hero-split${tall ? ' hero-tall' : ''}` : ''}`}>
        <div>
          {title}
          {lead}
          <Buttons actions={hero.actions} />
        </div>
        {hero.image && <Picture media={hero.image} priority />}
      </div>
    </section>
  )
}
