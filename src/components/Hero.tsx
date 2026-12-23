import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Front page: a row of photos from edge to edge, with the title and the text under it.
 *  Other pages: title and text, with a photo beside them if there is one. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const text = (
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
  )
  if (home && hero.image)
    return (
      <section className="hero hero-home">
        <div className="hero-photos">
          <Picture focus={hero.focus} media={hero.image} priority sizes="(max-width: 640px) 100vw, 34vw" />
          {hero.more?.map((m) => <Picture key={m.id} media={m} sizes="34vw" />)}
        </div>
        <div className="wrap">{text}</div>
      </section>
    )
  return (
    <section className="hero">
      <div className={`wrap${hero.image ? ' hero-split' : ''}`}>
        {text}
        {hero.image && (
          <figure>
            <Picture focus={hero.focus} media={hero.image} priority sizes="(max-width: 896px) 100vw, 700px" />
          </figure>
        )}
      </div>
    </section>
  )
}
