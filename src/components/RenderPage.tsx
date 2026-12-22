import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getContact } from '@/data/site'
import { T } from '@/i18n'
import type { Page } from '@/types'
import { Hero } from './Hero'
import { A } from './Md'
import { Phones } from './Phones'

export const RenderPage: React.FC<{ page: Page }> = async ({ page }) => {
  const { ask } = T[page.lang]
  const { phones } = await getContact()
  return (
    <>
      <Hero hero={page.hero} lang={page.lang} />
      <RenderBlocks blocks={page.layout} lang={page.lang} />
      {page.ask && (
        <section className="ask">
          <div className="wrap">
            <div>
              <h2>{ask.title}</h2>
              <p>
                {ask.text}{' '}
                <A className="ask-link" href={ask.href}>
                  {ask.label}
                </A>
              </p>
            </div>
            <Phones phones={phones} />
          </div>
        </section>
      )}
    </>
  )
}
