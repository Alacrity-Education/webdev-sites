import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getGlobal } from '@/data/site'
import type { Action, Contact, Hero, Page } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** One blade of the propeller in the company's logo. */
const Blade = () => (
  <svg aria-hidden="true" className="blade" preserveAspectRatio="none" viewBox="0 0 100 100">
    <path d="M3 33C3 27 9 24 18 22L82 13c10-1 14 4 14 14 0 26-6 48-15 63-5 8-14 10-24 5C35 84 4 50 3 33Z" />
  </svg>
)

const HERO = [640, 1100, 1600].map((w) => `/images/iort-50-prim-${w}.webp ${w}w`).join(', ')

const HomeHead: React.FC<{ hero: Hero }> = ({ hero }) => (
  <div className="hero">
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        <p className="lead">{joined(hero.lead!)}</p>
        <Buttons actions={hero.actions} />
      </div>
      <figure>
        <Blade />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="Unitatea mobilă de radioterapie IoRT-50, cu braț articulat" fetchPriority="high" height={1393} sizes="(min-width: 56rem) 46vw, 92vw" src="/images/iort-50-prim-1100.webp" srcSet={HERO} width={1600} />
        <figcaption>
          <A href={hero.caption!.href}>{hero.caption!.label}</A>
        </figcaption>
      </figure>
    </div>
  </div>
)

/** The title of an inner page. */
export const PageHead: React.FC<{ hero: Hero; crumbs?: Action[] }> = ({ hero, crumbs }) => (
  <div className={hero.image ? 'page-head wrap with-photo' : 'page-head wrap'}>
    <div>
      {crumbs && (
        <nav aria-label="Unde vă aflați" className="crumbs">
          {crumbs.map((c) => (
            <span key={c.href}>
              <A href={c.href}>{c.label}</A> /{' '}
            </span>
          ))}
        </nav>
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

export const RenderPage: React.FC<{ page: Page }> = async ({ page }) => {
  const c = await getGlobal<Contact>('contact')
  return (
    <>
      {page.slug === 'home' ? <HomeHead hero={page.hero} /> : <PageHead crumbs={page.crumbs} hero={page.hero} />}
      <RenderBlocks blocks={page.layout} />
      {page.slug !== 'contact' && (
        <aside className="call-band">
          <div className="wrap">
            <h2>Cereți o ofertă sau o intervenție</h2>
            <p>
              <a className="big" href={c.phone.href}>
                {c.phone.label}
              </a>
              <a className="big" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
          </div>
        </aside>
      )}
    </>
  )
}
