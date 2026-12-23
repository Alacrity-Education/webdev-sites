import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getContact } from '@/data/site'
import { T } from '@/i18n'
import type { Page } from '@/types'
import { Hero } from './Hero'

export async function RenderPage({ page }: { page: Page }) {
  const [t, c] = [T[page.lang], await getContact()]
  const phone = c.phones[0]!
  return (
    <>
      <Hero hero={page.hero} home={page.key === 'home'} lang={page.lang} />
      <RenderBlocks blocks={page.layout} lang={page.lang} />
      {page.offer && (
        <section className="ask">
          <div className="wrap">
            <div>
              <h2>{t.offer.title}</h2>
              <p>{t.offer.text}</p>
              <p className="dated">{t.dated}</p>
            </div>
            <p className="actions">
              <a aria-label={`${t.call} ${phone.label}`} className="btn" href={phone.href}>
                {phone.label}
              </a>
              <a className="btn btn-line" href={`mailto:${c.email}`}>
                {t.write}
              </a>
            </p>
          </div>
        </section>
      )}
    </>
  )
}
