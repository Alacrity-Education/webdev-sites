import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getContact } from '@/data/site'
import type { Page } from '@/types'
import { Hero } from './Hero'

export async function RenderPage({ page }: { page: Page }) {
  const { phone, email } = await getContact()
  return (
    <>
      <Hero hero={page.hero} home={page.slug === 'home'} />
      <RenderBlocks blocks={page.layout} />
      {page.offer && (
        <section className="ask">
          <div className="wrap">
            <div>
              <h2>Cereți o ofertă</h2>
              <p>Sunați-ne sau scrieți-ne ce ușă ori ce poartă aveți în vedere.</p>
            </div>
            <p className="actions">
              <a className="btn" href={phone.href}>
                {phone.label}
              </a>
              <a className="btn btn-clear" href={`mailto:${email}?subject=${encodeURIComponent('Cerere de ofertă')}`}>
                {email}
              </a>
            </p>
          </div>
        </section>
      )}
    </>
  )
}
