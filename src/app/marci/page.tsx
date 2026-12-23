import Link from 'next/link'
import { Call } from '@/components/Call'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { PageHead } from '@/components/RenderPage'
import { brandId, getBrands, getCatalog, getTopBrands } from '@/data/site'
import type { Brand } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata = pageMetadata({
  slug: 'marci',
  title: 'Mărci și top produse',
  meta: { description: 'Mărcile de tractoare, utilaje agricole și anvelope pentru care Agro Universal, Carei, furnizează produse: Steyr, Case, Amazone, Maschio Gaspardo și altele.' },
})

export default async function Brands() {
  const [brands, catalog, top] = await Promise.all([getBrands(), getCatalog(), getTopBrands()])
  const links = (b: Brand) =>
    b.categories.map((slug) => {
      const c = catalog.find((x) => x.slug === slug)
      if (!c) throw new Error(`content/globals/brands.json: "${b.name}" names the unknown category "${slug}"`)
      const shown = c.models.some((m) => m.brand === b.name)
      return (
        <li key={slug}>
          <Link href={`/produse/${slug}${shown ? `#marca-${brandId(b.name)}` : ''}`}>{c.label}</Link>
        </li>
      )
    })
  return (
    <>
      <PageHead hero={{ title: 'Mărci și top produse', lead: 'Furnizăm utilaje și piese pentru mărcile de mai jos.' }} />
      <section className="section">
        <div className="wrap">
          <h2>Top produse</h2>
          <ul className="top-list">
            {top.map((b) => (
              <li id={`top-${brandId(b.name)}`} key={b.name}>
                <h3>{b.name}</h3>
                <p>{b.items.join(', ')}</p>
                <ul>
                  {b.links.map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section pale">
        <div className="wrap">
          <h2>Toate mărcile</h2>
          <ul className="brands">
            {brands.map((b) => (
              <li id={brandId(b.name)} key={b.name}>
                {b.logo && (
                  <div className="brand-logo">
                    <Picture alt="" media={b.logo} />
                  </div>
                )}
                <h3>{b.name}</h3>
                <ul>{links(b)}</ul>
              </li>
            ))}
          </ul>
          <Call />
        </div>
      </section>
    </>
  )
}
