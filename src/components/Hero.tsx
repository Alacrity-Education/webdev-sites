import React from 'react'
import { A, Buttons, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Hero as HeroData } from '@/types'

/** Home: one wide photo, cut at the right into slanted bars like the logo, with the title under it.
 *  Other pages: title and short text, so that the photos below start at once. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home ? (
    <section className="wrap first">
      {hero.image && (
        <div className="first-photo slats">
          <Picture focus={hero.focus} media={hero.image} priority />
        </div>
      )}
      <div className="first-text">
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
    </section>
  ) : (
    <section className="wrap head">
      {hero.back && (
        <p className="back">
          <A href={hero.back.href}>
            <span aria-hidden="true">← </span>
            {hero.back.label}
          </A>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </section>
  )
