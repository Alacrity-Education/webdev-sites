import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getContact } from '@/data/site'
import type { Page } from '@/types'
import { Hero } from './Hero'

export async function RenderPage({ page }: { page: Page }) {
  const { sales } = await getContact()
  return (
    <>
      <Hero hero={page.hero} home={page.slug === 'home'} />
      <RenderBlocks blocks={page.layout} />
      {page.ask && (
        <section className="ask">
          <div className="wrap">
            <div>
              <h2>Întrebați de un model</h2>
              <p>Prețul, dimensiunile și culorile din stoc le aflați de la departamentul Vânzări.</p>
            </div>
            <p className="actions">
              {sales.phones.map((p) => (
                <a className="btn" href={p.href} key={p.href}>
                  {p.label}
                </a>
              ))}
            </p>
          </div>
        </section>
      )}
    </>
  )
}
