import type { Metadata } from 'next'
import { Catalogue } from '@/components/Catalogue'
import { Hero } from '@/components/Hero'
import { categoryHref, getCategories, productHref } from '@/data/site'
import { wordsOf } from '@/utilities/plain'
import { metadataFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = metadataFor(
  '/produse',
  'Toate produsele',
  'Catalogul Naturasan: 95 de produse în 13 categorii, de la produse pentru foc și igienizare la vopsele, siliconuri, adezivi și discuri abrazive.',
)

export default async function Products() {
  const groups = (await getCategories()).map((c) => ({
    title: c.title,
    href: categoryHref(c),
    products: c.products.map(({ name, label, lead, body, slug }) => ({
      name,
      label,
      lead,
      words: wordsOf(body.flat().join(' ')),
      href: productHref(c, { slug }),
    })),
  }))
  const total = groups.reduce((n, g) => n + g.products.length, 0)
  return (
    <>
      <Hero
        hero={{
          title: 'Toate produsele',
          lead: `Catalogul din 2007 are ${total} de produse în ${groups.length} categorii. Căutați după nume, după numele de pe ambalaj sau după ce aveți de făcut.`,
        }}
      />
      <Catalogue groups={groups} />
    </>
  )
}
