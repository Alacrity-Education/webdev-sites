import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen: title on a flat band (charcoal on the home page, light grey elsewhere), with the photo
 *  standing half on the band and half on the white page. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero${hero.contact ? ' hero-home' : ''}${hero.photo ? ' has-photo' : ''}`}>
    <div className="wrap">
      <div className="hero-grid">
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
        {hero.contact && (
          <dl className="hero-contact">
            {hero.contact.map((c) => (
              <div key={c.label}>
                <dt>{c.label}</dt>
                {c.value.split('\n').map((line) => (
                  <dd key={line}>
                    <Md>{line}</Md>
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        )}
      </div>
      {hero.photo && <Picture media={hero.photo} priority />}
    </div>
  </section>
)
