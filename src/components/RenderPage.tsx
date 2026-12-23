import Link from 'next/link'
import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** The title of an inner page, with its picture beside it if there is one. */
export const PageHead: React.FC<{ hero: Hero }> = ({ hero }) => (
  <div className="page-head wrap" data-picture={hero.image ? (hero.product ? 'product' : 'scene') : undefined}>
    <div>
      {hero.kicker && (
        <p className="kicker">
          <Link href={hero.kicker.href}>{hero.kicker.label}</Link>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.image && <Picture media={hero.image} priority />}
  </div>
)

/** The logo's three beams, each ending on one of the company's three fields of work. */
const HomeHero: React.FC<{ hero: Hero }> = ({ hero }) => (
  <div className="hero">
    <div className="wrap">
      <div className="hero-text">
        <svg aria-hidden="true" className="beams" preserveAspectRatio="none" viewBox="0 0 100 100">
          <path d="M92 16 0 100h27zM92 16 37 100h26zM92 16 73 100h27z" />
        </svg>
        <span aria-hidden="true" className="beacon" />
        <h1>{joined(hero.title)}</h1>
        <p className="lead">{joined(hero.lead!)}</p>
        <Buttons actions={hero.actions} />
      </div>
      <ul className="areas">
        {hero.areas!.map((a) => (
          <li key={a.href}>
            <Link href={a.href}>
              <Picture media={a.image} priority />
              <div>
                <h2>{a.label}</h2>
                <p>{a.text}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </div>
)

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    {page.hero.areas ? <HomeHero hero={page.hero} /> : <PageHead hero={page.hero} />}
    <RenderBlocks blocks={page.layout} />
  </>
)
