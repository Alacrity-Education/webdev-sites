import React from 'react'
import { FinderList, type Row } from '@/components/FinderList'
import { getCatalog, type Product, productHref } from '@/data/catalog'

/** Other names people look for. */
const ALSO: Record<string, string> = {
  dovleac: 'bostan',
  negrilica: 'nigella sativa',
  chia: 'salvia hispanica',
  caise: 'samburi',
  struguri: 'samburi',
  cardamon: 'cardamom',
}

/** All products, one row per plant, with a search field. */
export async function Finder() {
  const { plants, products } = await getCatalog()
  const entry = (p: Product, name = p.name) => ({
    name,
    href: productHref(p),
    sizes: p.sizes.map((s) => `${`${s.qty} – ${s.promo ?? s.price} lei`.replaceAll(' ', '\u00a0').replace('–', '–\u2060')}${s.promo ? ' (promoție)' : ''}${s.out ? ' (indisponibil momentan)' : ''}`),
  })
  const rows: Row[] = [
    ...plants.map((p) => ({
      id: p.id,
      name: p.name,
      colour: p.colour,
      also: ALSO[p.id],
      items: products.filter((x) => x.plant === p.id).map((x) => entry(x)),
    })),
    {
      id: 'creme',
      name: 'Creme hidratante',
      colour: '#2f6b1a',
      also: 'crema cosmetice',
      items: products.filter((x) => x.category === 'creme').map((x) => entry(x, `Cremă ${x.name}`)),
    },
    {
      id: 'cosmetice',
      name: 'Uleiuri cosmetice',
      colour: '#2f6b1a',
      also: 'cosmetice',
      items: products.filter((x) => x.category === 'uleiuri-cosmetice').map((x) => entry(x)),
    },
  ]
  return (
    <section className="band">
      <div className="wrap">
        <FinderList rows={rows} />
      </div>
    </section>
  )
}
