import Link from 'next/link'
import React from 'react'
import { HeroScene } from '@/drawings/HeroScene'
import type { Hero as HeroData, Lang } from '@/types'
import { Buttons, joined } from './Md'

/** First screen. On the front page: the text beside one drawing of a log house. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => (
  <section className={hero.art ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        {hero.parent && (
          <p className="crumb">
            <Link href={hero.parent.href}>{hero.parent.label}</Link>
          </p>
        )}
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} lang={lang} />
      </div>
    </div>
    {hero.art && <HeroScene />}
  </section>
)
