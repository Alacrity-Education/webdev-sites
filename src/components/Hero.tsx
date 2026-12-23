import React from 'react'
import type { Page } from '@/types'
import { Buttons } from './Md'
import { Picture } from './Picture'

/** First screen. With a photo: the photo from the left edge of the page, the text beside it. */
export const Hero: React.FC<{ hero: Page['hero'] }> = ({ hero }) => (
  <section className={hero.image ? 'hero' : 'page-head wrap'}>
    {hero.image && <Picture className="hero-image" media={hero.image} priority />}
    <div className="hero-text">
      <h1>{hero.title}</h1>
      {hero.lead && <p className="lead">{hero.lead}</p>}
      <Buttons actions={hero.actions} />
    </div>
  </section>
)
