import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getContact } from '@/data/site'
import type { Page } from '@/types'
import { Hero } from './Hero'

export async function RenderPage({ page }: { page: Page }) {
  const { showrooms } = await getContact()
  return (
    <>
      <Hero hero={page.hero} home={page.slug === 'home'} />
      <RenderBlocks blocks={page.layout} />
      {page.ask && (
        <section className="ask">
          <div className="wrap">
            <div>
              <h2>Cereți o ofertă</h2>
              <p>Consultanții noștri vă ajută să alegeți, la telefon sau în showroom.</p>
            </div>
            <ul>
              {showrooms.map((s) => (
                <li key={s.id}>
                  <span>{s.name}</span>
                  <a className="btn btn-white" href={s.phones[0]!.href}>
                    {s.phones[0]!.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
