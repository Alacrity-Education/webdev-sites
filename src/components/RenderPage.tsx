import React from 'react'
import type { Lang, Page, Plot } from '@/types'
import { num, tel } from '@/site/strings'
import { getCompany } from '@/data/site'
import { RenderBlocks, Rows } from './Blocks'
import { Header } from './Header'
import { A, Buttons, joined, Md } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'
import { CountyMap } from './Plots'

export const RenderPage: React.FC<{ page: Page; lang?: Lang }> = ({ page: { hero, layout }, lang }) => (
  <>
    <Header lang={lang} />
    <main id="content">
      <section className={hero.map ? 'head head-map' : 'head'}>
        <div className="wrap">
          <div className="head-text">
            <h1>{joined(hero.title)}</h1>
            {hero.lead && (
              <p className="lead">
                <Md>{hero.lead}</Md>
              </p>
            )}
            <Buttons actions={hero.actions} />
          </div>
          {hero.map && <CountyMap lang={lang} />}
        </div>
      </section>
      <RenderBlocks blocks={layout} />
    </main>
  </>
)

/** One plot: price and area beside the photo, then the technical data and the documents. */
export const RenderPlot = async ({ plot: p }: { plot: Plot }) => {
  const c = await getCompany()
  return (
    <>
      <Header />
      <main id="content">
        <section className="head head-plot">
          <div className="wrap">
            <div className="head-text">
              <p className="crumb">
                <A href="/terenuri">Terenuri de vânzare</A>
              </p>
              <h1>{joined(p.name)}</h1>
              <p className="lead">
                <Md>{p.intro}</Md>
              </p>
              <dl className="facts">
                <div>
                  <dt>Suprafață</dt>
                  <dd>{num(p.area)}&nbsp;m²</dd>
                </div>
                <div>
                  <dt>Preț</dt>
                  <dd>{p.price ? <>{num(p.price)}&nbsp;€/m²</> : 'la telefon'}</dd>
                </div>
                {p.price && (
                  <div>
                    <dt>Total</dt>
                    <dd>{num(Math.round(p.price * p.area * 100) / 100)}&nbsp;€</dd>
                  </div>
                )}
              </dl>
              <p className="confirm">{p.price ? 'Preț din lista de terenuri Nervia. Confirmați la telefon.' : 'Sunați pentru preț.'} Întrebați și dacă terenul este disponibil.</p>
              <Buttons
                actions={[
                  { label: `Sunați la ${c.phone}`, href: tel(c.phone) },
                  { label: 'Scrieți un e-mail', href: `mailto:${c.email}?subject=${encodeURIComponent(`Teren ${p.code}, ${p.name}`)}` },
                ]}
              />
            </div>
            <Picture media={p.photos[0]!} priority />
          </div>
        </section>
        <section className="band">
          <div className="wrap columns">
            <div>
              <h2>Date tehnice</h2>
              <Rows
                items={[
                  { label: 'Cod', text: p.code },
                  { label: 'Județ', text: p.county },
                  { label: 'Destinație', text: p.use },
                  ...p.rows,
                  { label: 'Coordonate GPS', text: `[${p.gps.replace(',', ', ')}](https://www.google.com/maps/search/?api=1&query=${p.gps})` },
                ]}
              />
            </div>
            <div>
              <h2>Utilități</h2>
              <Rows items={p.utilities} />
              {p.docs.length > 0 && (
                <>
                  <h2>Documente</h2>
                  <ul className="docs">
                    {p.docs.map((d) => (
                      <li key={d.href}>
                        <A href={d.href}>{d.label}</A>
                      </li>
                    ))}
                  </ul>
                  <p className="source">Cereți prețul la telefon.</p>
                </>
              )}
            </div>
          </div>
        </section>
        <RenderBlocks blocks={p.more ?? []} />
        {p.photos.length > 1 && (
          <section className="band">
            <div className="wrap">
              <div className="section-head">
                <h2>Imagini</h2>
                {p.photoNote && <p>{joined(p.photoNote)}</p>}
              </div>
              <Photos captions images={p.photos.slice(1)} />
            </div>
          </section>
        )}
        <RenderBlocks
          blocks={[{ blockType: 'ask', title: 'Vă interesează acest teren?', text: `Spuneți codul ${p.code} când sunați sau scrieți.` }]}
        />
      </main>
    </>
  )
}
