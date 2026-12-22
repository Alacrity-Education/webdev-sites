import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, Md } from './Md'
import { Picture } from './Picture'

/** home: full first screen, title and one button. photo: lower photo with the title, lead below. plain: flat green band. */
export const Hero: React.FC<{ hero: HeroData; lang?: 'ro' | 'en' }> = ({ hero, lang = 'ro' }) => {
  const lead = hero.lead && (
    <p className="lead">
      <Md>{hero.lead}</Md>
    </p>
  )
  if (!hero.image) return <PlainHero title={hero.title}>{lead}</PlainHero>
  const image = lang === 'en' && hero.image.altEn ? { ...hero.image, alt: hero.image.altEn } : hero.image
  return (
    <>
      <section className={`hero hero-${hero.type}`}>
        <Picture media={image} priority focus={hero.focus} className="hero-image" />
        <div className="wrap hero-text">
          <h1>{hero.title}</h1>
          <Buttons actions={hero.actions} accent />
        </div>
        {image.credit && (
          <p className="credit">
            {lang === 'en' ? 'Photo' : 'Foto'}: {image.credit}
          </p>
        )}
      </section>
      {lead && <div className="wrap hero-lead">{lead}</div>}
    </>
  )
}

export const PlainHero: React.FC<{ title: React.ReactNode; crumb?: React.ReactNode; children?: React.ReactNode }> = ({ title, crumb, children }) => (
  <section className="hero-plain">
    <div className="wrap">
      {crumb && <p className="crumb">{crumb}</p>}
      <h1>{title}</h1>
      {children}
    </div>
  </section>
)
