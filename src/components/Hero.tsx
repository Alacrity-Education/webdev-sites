import React from 'react'
import { Photo } from '@/blocks/Section'
import type { Lang } from '@/i18n'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined } from './Md'

/** Front page: the text beside a large photo. Every other page: the page above it, the title and one sentence. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => (
  <section className={hero.photo ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        {hero.up && (
          <p className="up">
            <A href={hero.up.href} lang={lang}>
              {hero.up.label}
            </A>
          </p>
        )}
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} lang={lang} />
      </div>
    </div>
    {hero.photo && <Photo eager image={hero.photo} lang={lang} />}
  </section>
)
