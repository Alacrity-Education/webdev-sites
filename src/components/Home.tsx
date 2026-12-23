import Link from 'next/link'
import React from 'react'
import { getCatalogs, getPhotos, texts } from '@/data/site'
import { Lineup } from '@/drawings/Lineup'
import { ROUTES } from '@/routes'
import type { CatalogKey, Lang } from '@/types'
import { ContactButtons, Facts, mailto, Photo } from './ui'

/** The photo that stands for each part of the catalogue. */
const COVER: Record<CatalogKey, string> = { tables: 'ms03', fireplaces: 'sn06', beds: 'pt02', toys: 'ju01', other: 'dv01' }
const GARDEN = ['dv13', 'dv20']

export const Home: React.FC<{ lang: Lang }> = async ({ lang }) => {
  const [catalogs, photo] = await Promise.all([getCatalogs(), getPhotos()])
  const t = texts.home
  return (
    <>
      <section className="hero">
        <div className="wrap hero-text">
          <h1>{t.title[lang]}</h1>
          <div>
            <p className="lead">{t.lead[lang]}</p>
            <ContactButtons lang={lang} mail={mailto(lang, 'Ramina')} />
          </div>
        </div>
        <Lineup caption={t.scale[lang]} lang={lang} />
      </section>

      <section className="band wrap">
        <h2>{t.products[lang]}</h2>
        <ul className="grid">
          {catalogs.map((c) => (
            <li className="card card-link" key={c.key}>
              <div className="card-photo">
                <Photo lang={lang} photo={photo(COVER[c.key])} />
              </div>
              <div className="card-text">
                <h3>
                  <Link href={ROUTES[c.key][lang]}>{texts.menu[c.key][lang]}</Link>
                </h3>
                <p>{c.lead[lang]}</p>
              </div>
            </li>
          ))}
          <li className="card card-link card-order">
            <div className="card-text">
              <h3>
                <Link href={ROUTES.order[lang]}>{texts.order.title[lang]}</Link>
              </h3>
              <p>{texts.order.lead[lang]}</p>
            </div>
          </li>
        </ul>
      </section>

      <section className="band tone">
        <div className="wrap split">
          <div className="prose">
            <h2>{t.gardenTitle[lang]}</h2>
            <p>{t.gardenText[lang]}</p>
            <p>
              <Link className="more" href={`${ROUTES.other[lang]}#gradina`}>
                {t.gardenLink[lang]}
              </Link>
            </p>
          </div>
          <div className="pair">
            {GARDEN.map((n) => (
              <Photo key={n} lang={lang} photo={photo(n)} />
            ))}
          </div>
        </div>
      </section>

      <section className="band wrap split split-top">
        <div className="prose">
          <h2>{t.aboutTitle[lang]}</h2>
          {t.about[lang].map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div>
          <h2>{t.contactTitle[lang]}</h2>
          <Facts lang={lang} />
        </div>
      </section>
    </>
  )
}
