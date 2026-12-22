import Link from 'next/link'
import React from 'react'
import { getPhoto } from '@/data/site'
import { HeroScene } from '@/drawings/HeroScene'
import type { Hero as HeroData, Lang } from '@/types'
import { Buttons, joined } from './Md'
import { Photo } from './Photo'

/** First screen. On the front page: the text beside one photo of a house, with a drawing in reserve. */
export const Hero = async ({ hero, lang }: { hero: HeroData; lang: Lang }) => (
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
    {hero.art && (
      <Photo className="hero-photo" eager photo={await getPhoto(hero.photo, lang)}>
        <HeroScene />
      </Photo>
    )}
  </section>
)
