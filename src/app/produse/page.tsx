import type { Metadata } from 'next'
import React from 'react'
import { Groups } from '@/blocks/RenderBlocks'
import { joined } from '@/components/Md'
import { PageHead } from '@/components/PageHead'
import { Search } from '@/components/Search'
import { getCatalog, getGlobal, getSections } from '@/data/site'
import type { ListInfo } from '@/types'
import { formatDate } from '@/utilities/dates'
import { count } from '@/utilities/format'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = pageMetadata({
  slug: 'produse',
  title: 'Lista de prețuri',
  meta: { description: 'Lista de prețuri Oftamedica, decembrie 2026: implanturi, cuțite și suturi oftalmologice, instrumentar, câmpuri, consumabile și teste diagnostice.' },
})

export default async function Products() {
  const { date } = await getGlobal<ListInfo>('list')
  const list = await Promise.all(
    (await getCatalog()).map(async (c) => ({ slug: c.slug, title: c.title, n: (await getSections(c)).reduce((n, s) => n + s.products.length, 0) })),
  )
  return (
    <>
      <PageHead
        lead={`Prețuri în lei, cu TVA inclus, din lista de la ${formatDate(date)}. Confirmați prețul și stocul la comandă.`}
        title="Lista de prețuri, decembrie 2026"
      />
      <div className="wrap products">
        <Search />
        <h2>Produse pe grupe</h2>
        <Groups />
        <h2>Toate categoriile</h2>
        <ul className="index">
          {list.map((c) => (
            <li key={c.slug}>
              <a href={`/produse/${c.slug}`}>{joined(c.title)}</a>
              <span>{count(c.n)}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
