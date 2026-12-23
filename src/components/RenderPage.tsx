import Link from 'next/link'
import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** The title of an inner page. */
export const PageHead: React.FC<{ hero: Hero; up?: { label: string; href: string }; children?: React.ReactNode }> = ({ hero, up, children }) => (
  <div className="page-head wrap">
    <div>
      {up && (
        <p className="up">
          <Link href={up.href}>{up.label}</Link>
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
    {children}
  </div>
)

/** The first screen: a strip of the company's own belts under the black bar, then what it does and the search. */
const Home: React.FC<{ page: Page }> = ({ page }) => (
  <div className="hero">
    <ul className="strip">
      {page.strip?.map((s) => (
        <li key={s.href}>
          <Link href={s.href}>
            <Picture alt="" media={s.image} priority />
            <span>{s.label}</span>
          </Link>
        </li>
      ))}
    </ul>
    <div className="wrap hero-text">
      <div>
        <h1>{joined(page.hero.title)}</h1>
        <p className="lead">{page.hero.lead}</p>
      </div>
      <form action="/produse" className="search" role="search">
        <label htmlFor="q">Căutați după profil, lungime sau cod</label>
        <div>
          <input autoComplete="off" id="q" name="q" placeholder="de exemplu: T10 500" type="search" />
          <button className="btn" type="submit">
            Căutați
          </button>
        </div>
        <p>
          sau <Link href="/produse">vedeți toate produsele</Link>
        </p>
      </form>
    </div>
  </div>
)

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    {page.strip ? <Home page={page} /> : <PageHead hero={page.hero} />}
    <RenderBlocks blocks={page.layout} />
  </>
)
