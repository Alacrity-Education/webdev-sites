import React from 'react'
import type { Hero as HeroData } from '@/types'
import { FactList } from './FactList'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. On the home page the text and the photo are two blocks side by side, shaped like
 *  the M and the P of the logo. The photos are 440 to 676 px wide, so none is shown wider than it is. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero wrap ${hero.image ? 'hero-photo' : 'hero-plain'}${home ? ' hero-home' : ''}`}>
    <div className="hero-text">
      {hero.parent && (
        <p className="parent">
          <A href={hero.parent.href}>{hero.parent.label}</A>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      {hero.facts && <FactList items={hero.facts} />}
      {hero.note && (
        <p className="note">
          <Md>{hero.note}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.image && (
      <figure className="hero-image" style={home ? undefined : { maxWidth: hero.image.width }}>
        <Picture focus={hero.focus} media={hero.image} priority />
        {hero.caption && (
          <figcaption>
            <Md>{hero.caption}</Md>
          </figcaption>
        )}
      </figure>
    )}
  </section>
)
