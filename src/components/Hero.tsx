import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Text: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <>
    {hero.back && (
      <p className="back">
        <A href={hero.back.href}>
          <span aria-hidden="true">←</span> {hero.back.label}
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
  </>
)

/** The logo's sphere is cut by two white gaps with a thin red bar between them. The front page is cut the
 *  same way: red area, bar, photo. Inner pages keep only the bar beside their photo. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home && hero.image ? (
    <section className="hero-home">
      <div className="hero-panel">
        <Text hero={hero} />
      </div>
      <div aria-hidden="true" className="hero-bar" />
      <Picture focus={hero.focus} media={hero.image} priority sizes="(max-width: 896px) 100vw, 60vw" />
    </section>
  ) : (
    <section className="hero">
      <div className={`wrap${hero.image ? ' hero-split' : ''}`}>
        <div>
          <Text hero={hero} />
        </div>
        {hero.image && (
          <figure className={hero.whole ? 'whole' : undefined}>
            <Picture focus={hero.focus} media={hero.image} priority sizes="(max-width: 896px) 100vw, 600px" />
            {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
