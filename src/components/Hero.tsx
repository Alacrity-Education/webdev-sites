import React from 'react'
import { photo } from '@/data/site'
import type { Hero as HeroData, Ui } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen: the title, then three photos of the wood side by side on a green field.
 *  Pages without photos end at the text. */
export const Hero: React.FC<{ hero: HeroData; ui: Ui; home?: boolean }> = ({ hero, ui, home }) => (
  <section className={`hero${home ? ' hero-home' : ''}${hero.strip ? '' : ' hero-plain'}`}>
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      <div>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {hero.strip && (
      <div className="strip">
        <ul className="wrap">
          {hero.strip.map((ref) => {
            const p = photo(ref, ui)
            return (
              <li key={p.id}>
                <figure>
                  <Picture alt="" photo={p} priority />
                  <figcaption>{p.caption}</figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    )}
  </section>
)
