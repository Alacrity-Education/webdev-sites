import Link from 'next/link'
import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getCatalog } from '@/data/site'
import type { Action, Hero, Page } from '@/types'
import { Assembly } from './Assembly'
import { Buttons, joined, Md } from './Md'
import { SearchForm } from './SearchForm'

export const Crumbs: React.FC<{ items: Action[] }> = ({ items }) => (
  <nav aria-label="Unde sunteți" className="crumbs">
    <ol>
      {items.map((c) => (
        <li key={c.href}>
          <Link href={c.href}>{c.label}</Link>
        </li>
      ))}
    </ol>
  </nav>
)

/** The title of an inner page. */
export const PageHead: React.FC<{ hero: Hero; crumbs?: Action[]; kind?: string }> = ({ hero, crumbs, kind }) => (
  <div className="page-head wrap">
    {crumbs && <Crumbs items={crumbs} />}
    <h1>{joined(hero.title)}</h1>
    {kind && <p className="kind">{kind}</p>}
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </div>
)

const HomeHero: React.FC<{ hero: Hero }> = async ({ hero }) => (
  <div className="hero">
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      <div>
        <p className="lead">{hero.lead}</p>
        <SearchForm />
        <ul aria-label="Mărci și grupe" className="marks">
          {(await getCatalog()).map((g) => (
            <li key={g.slug}>
              <Link href={`/catalog/${g.slug}`}>{g.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <Assembly />
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    {home ? <HomeHero hero={page.hero} /> : <PageHead hero={page.hero} />}
    <RenderBlocks blocks={page.layout} />
  </>
)
