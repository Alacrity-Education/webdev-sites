import React from 'react'
import type { Hero as HeroData, Lang } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Photo } from './Picture'

/** Title and text, with a photo beside them if there is one, over a slate line that starts with the
 *  company's green band. On the home page the band carries the phone number and the line the address. */
export const Hero: React.FC<{ hero: HeroData; lang?: Lang }> = ({ hero, lang = 'ro' }) => (
  <section className={`hero${hero.strip ? ' hero-home' : ''}`}>
    <div className={`wrap${hero.image ? ' hero-split' : ''}`}>
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.image && <Photo eager lang={lang} media={hero.image} />}
    </div>
    <div className="strip">
      {hero.strip && (
        <div className="wrap">
          <p className="strip-phone">
            {hero.strip.label} <a href={hero.strip.phone.href}>{hero.strip.phone.label}</a>
          </p>
          <p className="strip-place">{joined(hero.strip.address)}</p>
        </div>
      )}
    </div>
  </section>
)
