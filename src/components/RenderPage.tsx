import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getGlobal } from '@/data/site'
import type { Contact, Page } from '@/types'
import { joined } from './Md'
import { PageHead } from './PageHead'
import { SearchForm } from './SearchForm'
import { Thread } from './Thread'

export async function RenderPage({ page, home }: { page: Page; home?: boolean }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <>
      {home ? (
        <div className="hero">
          <div className="wrap hero-text">
            <h1>{joined(page.hero.title)}</h1>
            <div>
              <p className="lead">{page.hero.lead}</p>
              <SearchForm />
              <p className="hero-call">
                Comenzi și oferte: <a href={c.phone.href}>{c.phone.label}</a>, {joined(c.hours)}
              </p>
            </div>
          </div>
          <Thread />
        </div>
      ) : (
        <PageHead {...page.hero} />
      )}
      <RenderBlocks blocks={page.layout} />
    </>
  )
}
