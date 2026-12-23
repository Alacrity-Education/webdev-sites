import Link from 'next/link'
import { Call } from '@/components/Call'
import { Picture } from '@/components/Picture'
import { PageHead } from '@/components/RenderPage'
import { Search } from '@/components/Search'
import { getCatalog, getPage } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata = pageMetadata({
  slug: 'produse',
  title: 'Categorii produse',
  meta: { description: 'Tractoare, combine, semănători, pluguri, remorci, cisterne, anvelope și alte categorii de utilaje agricole și piese Agro Universal, pe mărci și modele.' },
})

export default async function Products() {
  const [catalog, green] = await Promise.all([getCatalog(), getPage('seko-green-line')])
  const photo = green!.layout.map((b) => ('image' in b ? b.image : undefined)).find(Boolean)
  return (
    <>
      <PageHead hero={{ title: 'Categorii produse', lead: 'Alegeți categoria utilajului sau căutați o marcă ori un model.' }} />
      <div className="section">
        <div className="wrap">
          <Search />
          <ul className="category-list">
            {catalog.map((c) => (
              <li key={c.slug}>
                <Picture alt="" media={c.tile} />
                <div>
                  <h2>
                    <Link href={`/produse/${c.slug}`}>{c.title}</Link>
                  </h2>
                  <p>{c.brands.join(', ')}</p>
                </div>
              </li>
            ))}
            <li>
              {photo && <Picture alt="" media={photo} />}
              <div>
                <h2>
                  <Link href="/seko-green-line">Compostare: Seko Green Line</Link>
                </h2>
                <p>Seko</p>
              </div>
            </li>
          </ul>
          <Call />
        </div>
      </div>
    </>
  )
}
