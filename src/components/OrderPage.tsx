import Link from 'next/link'
import React from 'react'
import { company, getPhotos, texts } from '@/data/site'
import { ROUTES } from '@/routes'
import type { CatalogKey, Lang } from '@/types'
import { A, ContactButtons, mailto, Photo } from './ui'

const START: [string, CatalogKey][] = [
  ['ms03', 'tables'],
  ['sn04', 'fireplaces'],
  ['pt01', 'beds'],
]

export const OrderPage: React.FC<{ lang: Lang }> = async ({ lang }) => {
  const t = texts.order
  const photo = await getPhotos()
  return (
    <>
      <div className="wrap page-head">
        <h1>{t.title[lang]}</h1>
        <p className="lead">{t.lead[lang]}</p>
      </div>
      <section className="wrap group prose">
        <h2>{t.listTitle[lang]}</h2>
        <ul className="bullets">
          {t.list[lang].map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <ContactButtons lang={lang} mail={mailto(lang, t.mailSubject[lang], undefined, texts.mail.orderFields[lang])} />
        <p>
          <A href={company.orderForm[lang]} lang={lang}>
            {t.form[lang]}
          </A>
        </p>
      </section>
      <section className="band tone">
        <div className="wrap">
          <h2>{t.startTitle[lang]}</h2>
          <ul className="grid">
            {START.map(([n, key]) => (
              <li className="card card-link" key={n}>
                <div className="card-photo">
                  <Photo lang={lang} photo={photo(n)} />
                </div>
                <div className="card-text">
                  <h3>
                    <Link href={ROUTES[key][lang]}>{texts.menu[key][lang]}</Link>
                  </h3>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
