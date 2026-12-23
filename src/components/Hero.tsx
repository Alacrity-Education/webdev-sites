import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Eye } from './Eye'
import { Buttons, joined } from './Md'
import { Picture } from './Picture'
import { Visit } from './Visit'

/** With an image: the front page, the photo inside the eye of the logo. Without: the title of an inner page. */
export const Hero: React.FC<{ hero: HeroData; nav?: React.ReactNode }> = ({ hero, nav }) => (
  <section className={hero.image ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div>
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
        {hero.image && <Visit />}
      </div>
      {hero.image && (
        <Eye>
          <Picture first media={hero.image} sizes="(min-width: 64rem) 22rem, 50vw" />
        </Eye>
      )}
      {nav}
    </div>
  </section>
)
