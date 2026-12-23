import React from 'react'
import type { Hero as HeroData } from '@/types'
import { FactList } from './FactList'
import { Gallery } from './Gallery'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Picture } from './Picture'

/** First screen of every page. The company's photos are 680 to 1024 px wide, so they stand beside the
 *  text. On the home page the text is a red panel as tall as the photo, like the company's sign. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero wrap ${hero.image ? 'hero-photo' : 'hero-plain'}${home ? ' hero-home' : ''}`}>
    <div className="hero-text">
      {hero.up && (
        <p className="up">
          <A href={hero.up.href}>← {hero.up.label}</A>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Paragraphs text={hero.text} />
      {hero.facts && <FactList items={hero.facts} />}
      <Buttons actions={hero.actions} />
    </div>
    {hero.image && (
      <div className="hero-image">
        <figure>
          <Picture focus={hero.focus} media={hero.image} priority />
          {hero.caption && <figcaption>{hero.caption}</figcaption>}
        </figure>
        {hero.more && <Gallery photos={hero.more} />}
      </div>
    )}
  </section>
)
