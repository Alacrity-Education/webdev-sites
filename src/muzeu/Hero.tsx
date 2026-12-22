import React from 'react'
import type { Hero, LinkItem } from './types'
import { A, Actions, Inline, Picture, keepRanges } from './ui'

export const Crumbs: React.FC<{ items: LinkItem[] }> = ({ items }) => (
  <nav className="crumbs" aria-label="Unde vă aflați">
    <ol>
      {items.map((c) => (
        <li key={c.href}>
          <A href={c.href}>{c.label}</A>
        </li>
      ))}
    </ol>
  </nav>
)

export const PageHero: React.FC<{ hero: Hero; children?: React.ReactNode }> = ({
  hero,
  children,
}) => {
  const { image } = hero
  const cls = ['wrap hero', image && 'has-image', hero.type === 'home' && 'is-home', hero.whole && 'is-whole']
  return (
    <section className={cls.filter(Boolean).join(' ')}>
      <div>
        {hero.crumbs && <Crumbs items={hero.crumbs} />}
        {hero.kicker && <p className="kicker">{keepRanges(hero.kicker)}</p>}
        <h1>{keepRanges(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Inline text={hero.lead} />
          </p>
        )}
        {children}
        <Actions links={hero.links} />
      </div>
      {image && (
        <figure style={hero.whole ? { maxWidth: Math.round(image.width * 1.35) } : undefined}>
          <Picture
            image={image}
            eager
            sizes={hero.type === 'home' ? '(min-width: 960px) 46rem, 100vw' : '(min-width: 960px) 36rem, 100vw'}
          />
          {hero.caption && <figcaption>{keepRanges(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  )
}
