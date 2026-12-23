import Link from 'next/link'
import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** The title of an inner page. */
export const PageHead: React.FC<{ hero: Hero }> = ({ hero }) => (
  <div className="page-head wrap">
    {hero.up && (
      <p className="up">
        <Link href={hero.up.href}>{hero.up.label}</Link>
      </p>
    )}
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
    {hero.image && <Picture className="page-photo" media={hero.image} priority sizes="100vw" />}
  </div>
)

/** First screen: how a part is made, drawn as the company names the steps: mastermodel, mould, part. */
const HomeHero: React.FC<{ hero: Hero }> = ({ hero }) => (
  <div className="hero">
    <div className="wrap">
      <div>
        <h1>{joined(hero.title)}</h1>
        <p className="lead">{joined(hero.lead!)}</p>
        <Buttons actions={hero.actions} />
      </div>
      <div className="steps">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" fetchPriority="high" height={656} src="/matrita.svg" width={560} />
        <ol>
          <li>Mastermodel</li>
          <li>Matriță</li>
          <li>Piesă</li>
        </ol>
      </div>
    </div>
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    {home ? <HomeHero hero={page.hero} /> : <PageHead hero={page.hero} />}
    <RenderBlocks blocks={page.layout} />
  </>
)
