import type { Metadata } from 'next'
import { PageHead } from '@/components/RenderPage'
import { GroupTiles } from '@/components/Products'
import { Search } from '@/components/Search'
import { getCatalog, getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = pageMetadata({
  slug: 'produse',
  title: 'Produse',
  meta: { description: 'Toate produsele Euro Safety Invest, Constanța: căutare după nume sau cod și cele cinci grupe ale catalogului de echipamente de protecție.' },
})

export default async function Products() {
  const [catalog, c] = await Promise.all([getCatalog(), getGlobal<Contact>('contact')])
  return (
    <>
      <PageHead hero={{ title: 'Produse', lead: `Cinci grupe și ${catalog.length} de categorii. Căutați după nume, material sau codul din catalog.` }} />
      <section className="block block-products">
        <div className="wrap">
          <Search phone={c.phones[0]!.label} />
          <h2>Categorii</h2>
          <GroupTiles />
        </div>
      </section>
    </>
  )
}
