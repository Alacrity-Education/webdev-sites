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
              <h2>Vreți un preț?</h2>
              <p>Sunați-ne sau scrieți-ne. Întrebați și dacă mai este valabilă plata în 10{'\u00a0'}rate fără dobândă.</p>
            </div>
            <p className="actions">
              <a className="btn btn-white" href={phone.href}>
                {phone.label}
              </a>
              <a className="btn btn-clear" href={`mailto:${email}`}>
                {email}
              </a>
            </p>
          </div>
        </section>
      )}
    </>
  )
}
